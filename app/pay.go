package main

import (
	"bytes"
	"context"
	"crypto/hmac"
	"crypto/sha512"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"
)

var client = &http.Client{Timeout: 7 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}

type obj = map[string]any

func (a *app) mid(ctx context.Context, endpoint string, payload any, out any) error {
	method := "GET"
	var b []byte
	if payload != nil {
		method = "POST"
		b, _ = json.Marshal(payload)
	}
	req, err := http.NewRequestWithContext(ctx, method, endpoint, bytes.NewReader(b))
	if err != nil {
		return err
	}
	req.SetBasicAuth(a.key, "")
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	res, err := client.Do(req)
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode/100 != 2 {
		return errors.New("payment provider unavailable")
	}
	return json.NewDecoder(io.LimitReader(res.Body, 65536)).Decode(out)
}

// Amounts displayed on the offer are verified snapshots. Revalidate before any order.
func (a *app) checkout(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	uid := a.user(r)
	if uid == 0 {
		w.WriteHeader(401)
		return
	}
	plan := r.PostFormValue("plan")
	extra := plan == "extra"
	pay := map[string][]string{"qris": {"other_qris", "gopay"}, "gopay": {"gopay"}, "va": {"bank_transfer", "echannel"}}[r.PostFormValue("method")]
	if (!extra && plan != "basic") || pay == nil {
		w.WriteHeader(400)
		return
	}
	prefix := "MIDTRANS_" + strings.ToUpper(env("MIDTRANS_ENV")) + "_"
	link := env(prefix + "LINK_" + strings.ToUpper(plan))
	if a.key == "" || a.merchant == "" || link == "" || env("CHECKOUT_ENABLED") != "true" {
		unavailable(w)
		return
	}
	amount := 109000
	if extra {
		amount = 129000
	}
	var price struct {
		Order    string `json:"order_id"`
		Merchant string `json:"merchant_id"`
		Type     string `json:"payment_link_type"`
		Amount   int    `json:"gross_amount"`
	}
	if a.mid(ctx, a.api+"/v1/payment-links/"+url.PathEscape(link), nil, &price) != nil || price.Order != link || price.Merchant != a.merchant || price.Type != "FIXED_AMOUNT" || price.Amount != amount {
		unavailable(w)
		return
	}
	var owned bool
	var email string
	if a.db.QueryRow(ctx, "SELECT EXISTS(SELECT 1 FROM entitlements WHERE uid=$1 AND course='anti-gtm'),email FROM users WHERE id=$1 AND email_verified", uid).Scan(&owned, &email) != nil {
		unavailable(w)
		return
	}
	if owned {
		http.Redirect(w, r, a.member+"/belajar", 303)
		return
	}
	id := "km-" + token()[:32]
	_, err := a.db.Exec(ctx, "INSERT INTO orders(id,uid,course,extra,amount,attribution) VALUES($1,$2,'anti-gtm',$3,$4,$5)", id, uid, extra, price.Amount, attribution(r))
	if err != nil {
		unavailable(w)
		return
	}
	var result struct {
		Redirect string `json:"redirect_url"`
	}
	data := obj{"customer_details": obj{"email": email}, "transaction_details": obj{"order_id": id, "gross_amount": price.Amount}, "enabled_payments": pay, "callbacks": obj{"finish": a.origin + "/checkout/selesai"}}
	if a.mid(ctx, a.snap+"/snap/v1/transactions", data, &result) != nil || !strings.HasPrefix(result.Redirect, a.snap+"/snap/") {
		unavailable(w)
		return
	}
	http.Redirect(w, r, result.Redirect, 303)
}

type notification struct {
	ID          string `json:"order_id"`
	StatusCode  string `json:"status_code"`
	Amount      string `json:"gross_amount"`
	Signature   string `json:"signature_key"`
	Status      string `json:"transaction_status"`
	Transaction string `json:"transaction_id"`
	Currency    string `json:"currency"`
	Merchant    string `json:"merchant_id"`
	Fraud       string `json:"fraud_status"`
}

func (n notification) valid(key string) bool {
	sum := sha512.Sum512([]byte(n.ID + n.StatusCode + n.Amount + key))
	got, e := hex.DecodeString(n.Signature)
	return key != "" && e == nil && hmac.Equal(got, sum[:])
}
func (a *app) notify(w http.ResponseWriter, r *http.Request) {
	var n notification
	if json.NewDecoder(r.Body).Decode(&n) != nil || !n.valid(a.key) {
		w.WriteHeader(403)
		return
	}
	if n.Status != "settlement" {
		w.WriteHeader(200)
		return
	}
	if n.Currency != "IDR" || n.StatusCode != "200" || n.Transaction == "" || n.Merchant != a.merchant || a.merchant == "" || (n.Fraud != "" && n.Fraud != "accept") {
		w.WriteHeader(400)
		return
	}
	ctx := r.Context()
	tx, e := a.db.Begin(ctx)
	if e != nil {
		unavailable(w)
		return
	}
	defer tx.Rollback(ctx)
	var uid int64
	var amount int
	var course string
	var extra, paid, consent bool
	e = tx.QueryRow(ctx, "SELECT uid,course,extra,amount,paid IS NOT NULL,attribution IS NOT NULL FROM orders WHERE id=$1 FOR UPDATE", n.ID).Scan(&uid, &course, &extra, &amount, &paid, &consent)
	if e != nil {
		unavailable(w)
		return
	}
	if n.Amount != strconv.Itoa(amount)+".00" && n.Amount != strconv.Itoa(amount) {
		w.WriteHeader(400)
		return
	}
	if paid {
		w.WriteHeader(200)
		return
	}
	_, e = tx.Exec(ctx, "INSERT INTO payments(order_id,transaction_id) VALUES($1,$2)", n.ID, n.Transaction)
	if e == nil {
		_, e = tx.Exec(ctx, "UPDATE orders SET paid=now() WHERE id=$1", n.ID)
	}
	if e == nil {
		_, e = tx.Exec(ctx, `INSERT INTO entitlements VALUES($1,$2,$3) ON CONFLICT(uid,course) DO UPDATE SET extra=entitlements.extra OR excluded.extra`, uid, course, extra)
	}
	if e == nil && consent {
		_, e = tx.Exec(ctx, "INSERT INTO events(order_id) VALUES($1)", n.ID)
	}
	if e != nil || tx.Commit(ctx) != nil {
		unavailable(w)
		return
	}
	w.WriteHeader(200)
}
func clientIP(r *http.Request) string {
	if env("TRUST_CF") == "true" {
		if ip := net.ParseIP(r.Header.Get("CF-Connecting-IP")); ip != nil {
			return ip.String()
		}
	}
	ip, _, _ := net.SplitHostPort(r.RemoteAddr)
	return ip
}
func attribution(r *http.Request) any {
	if r.PostFormValue("marketing") != "yes" || env("META_PIXEL_ID") == "" || env("META_CAPI_ACCESS_TOKEN") == "" {
		return nil
	}
	values := obj{"client_ip_address": clientIP(r), "client_user_agent": r.UserAgent()}
	for _, k := range []string{"fbp", "fbc"} {
		if c, e := r.Cookie("_" + k); e == nil {
			values[k] = c.Value
		}
	}
	return values
}
func (a *app) dispatch() {
	if env("META_PIXEL_ID") == "" || env("META_CAPI_ACCESS_TOKEN") == "" || env("MIDTRANS_ENV") != "production" {
		return
	}
	for range time.Tick(5 * time.Second) {
		ctx, cancel := context.WithTimeout(context.Background(), 12*time.Second)
		a.sendOne(ctx)
		cancel()
	}
}
func (a *app) sendOne(ctx context.Context) {
	var id, course, email string
	var amt, ts int64
	var attrs obj
	err := a.db.QueryRow(ctx, `WITH picked AS (UPDATE events SET attempts=attempts+1,retry=now()+interval '5 minutes' WHERE order_id=(SELECT order_id FROM events WHERE retry<=now() AND attempts<12 AND sent IS NULL ORDER BY retry LIMIT 1 FOR UPDATE SKIP LOCKED) RETURNING order_id)
 SELECT o.id,o.course,o.amount,extract(epoch from o.paid)::bigint,o.attribution,CASE WHEN u.email_verified THEN u.email ELSE '' END FROM picked JOIN orders o ON o.id=order_id JOIN users u ON u.id=o.uid WHERE o.paid IS NOT NULL`).Scan(&id, &course, &amt, &ts, &attrs, &email)
	if err != nil {
		return
	}

	if email != "" {
		attrs["em"] = []string{hash(strings.ToLower(strings.TrimSpace(email)))}
	}
	event := obj{"event_name": "Purchase", "event_time": ts, "event_id": id, "action_source": "website", "event_source_url": a.origin + "/checkout/selesai", "user_data": attrs, "custom_data": obj{"value": amt, "currency": "IDR", "content_ids": []string{course}}}
	body, _ := json.Marshal(obj{"data": []obj{event}})
	req, e := http.NewRequestWithContext(ctx, "POST", "https://graph.facebook.com/v24.0/"+url.PathEscape(env("META_PIXEL_ID"))+"/events", bytes.NewReader(body))
	if e != nil {
		return
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+env("META_CAPI_ACCESS_TOKEN"))
	res, e := client.Do(req)
	if e != nil {
		return
	}
	defer res.Body.Close()
	var ack struct {
		Count int `json:"events_received"`
	}
	if res.StatusCode == 200 && json.NewDecoder(res.Body).Decode(&ack) == nil && ack.Count == 1 {
		a.db.Exec(ctx, "UPDATE events SET sent=now() WHERE order_id=$1", id)
	}
}
