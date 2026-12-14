package main

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/big"
	"net/http"
	"regexp"
	"strings"
)

type Sender interface {
	SendOTP(context.Context, string, string) error
}

func token() string        { var b [32]byte; rand.Read(b[:]); return hex.EncodeToString(b[:]) }
func hash(s string) string { return fmt.Sprintf("%x", sha256.Sum256([]byte(s))) }
func digest(s string) string {
	h := hmac.New(sha256.New, []byte(env("SESSION_SECRET")))
	h.Write([]byte(s))
	return hex.EncodeToString(h.Sum(nil))
}

var number = regexp.MustCompile("^628[0-9]{8,11}$")

func phone(r *http.Request) string {
	s := strings.TrimPrefix(strings.ReplaceAll(strings.TrimSpace(r.PostFormValue("phone")), " ", ""), "+")
	if strings.HasPrefix(s, "0") {
		s = "62" + s[1:]
	}
	return s
}
func (a *app) allow(ctx context.Context, k string, max int) bool {
	var n int
	err := a.db.QueryRow(ctx, `INSERT INTO limits VALUES($1,1,now()+interval '10 minutes') ON CONFLICT(k) DO UPDATE SET n=CASE WHEN limits.expires<now() THEN 1 ELSE limits.n+1 END,expires=CASE WHEN limits.expires<now() THEN excluded.expires ELSE limits.expires END RETURNING n`, digest(k)).Scan(&n)
	return err == nil && n <= max
}
func (a *app) otp(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	p := phone(r)
	if !number.MatchString(p) {
		http.Error(w, "Periksa nomor WhatsApp Bunda.", 400)
		return
	}
	if a.sender == nil {
		http.Error(w, "Pengiriman kode WhatsApp belum aktif. Belum ada tagihan.", 503)
		return
	}
	if !a.allow(ctx, p, 3) || !a.allow(ctx, "send:"+clientIP(r), 30) {
		http.Error(w, "Coba lagi dalam 10 menit.", 429)
		return
	}
	n, e := rand.Int(rand.Reader, big.NewInt(1000000))
	if e != nil {
		unavailable(w)
		return
	}
	code := fmt.Sprintf("%06d", n)
	_, e = a.db.Exec(ctx, `INSERT INTO challenges VALUES($1,$2,now()+interval '5 minutes',0) ON CONFLICT(phone) DO UPDATE SET digest=excluded.digest,expires=excluded.expires,tries=0`, p, digest(p+":"+code))
	if e != nil {
		unavailable(w)
		return
	}
	if a.sender.SendOTP(ctx, p, code) != nil {
		a.db.Exec(ctx, "DELETE FROM challenges WHERE phone=$1 AND digest=$2", p, digest(p+":"+code))
	}
	render(w, "code", map[string]string{"Phone": p, "Plan": r.PostFormValue("plan"), "Method": r.PostFormValue("method")})
}
func (a *app) verify(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	p := phone(r)
	var want string
	if !number.MatchString(p) || !a.allow(ctx, "verify:"+p, 15) {
		w.WriteHeader(429)
		return
	}
	tx, e := a.db.Begin(ctx)
	if e != nil {
		unavailable(w)
		return
	}
	defer tx.Rollback(ctx)
	e = tx.QueryRow(ctx, "UPDATE challenges SET tries=tries+1 WHERE phone=$1 AND expires>now() AND tries<5 RETURNING digest", p).Scan(&want)
	if e != nil || !hmac.Equal([]byte(want), []byte(digest(p+":"+r.PostFormValue("code")))) {
		tx.Commit(ctx)
		http.Error(w, "Kode salah atau kedaluwarsa. Kembali untuk mencoba lagi.", 401)
		return
	}
	var uid int64
	t := token()
	_, e = tx.Exec(ctx, "DELETE FROM challenges WHERE phone=$1", p)
	if e == nil {
		e = tx.QueryRow(ctx, "INSERT INTO users(phone) VALUES($1) ON CONFLICT(phone) DO UPDATE SET phone=excluded.phone RETURNING id", p).Scan(&uid)
	}
	if e == nil {
		_, e = tx.Exec(ctx, "INSERT INTO sessions VALUES($1,$2,now()+interval '7 days')", hash(t), uid)
	}
	if e != nil || tx.Commit(ctx) != nil {
		unavailable(w)
		return
	}
	http.SetCookie(w, cookie(t, 604800))
	if plan := r.PostFormValue("plan"); plan == "basic" || plan == "extra" {
		render(w, "review", map[string]string{"Plan": plan, "Method": r.PostFormValue("method"), "Pixel": env("META_PIXEL_ID")})
		return
	}
	http.Redirect(w, r, a.member+"/belajar", 303)
}
func cookie(t string, n int) *http.Cookie {
	return &http.Cookie{Name: "__Host-km", Value: t, Secure: true, HttpOnly: true, Path: "/", SameSite: http.SameSiteLaxMode, MaxAge: n}
}
func (a *app) user(r *http.Request) int64 {
	c, e := r.Cookie("__Host-km")
	if e != nil {
		return 0
	}
	var uid int64
	a.db.QueryRow(r.Context(), "SELECT uid FROM sessions WHERE token=$1 AND expires>now()", hash(c.Value)).Scan(&uid)
	return uid
}
func (a *app) logout(w http.ResponseWriter, r *http.Request) {
	if c, e := r.Cookie("__Host-km"); e == nil {
		a.db.Exec(r.Context(), "DELETE FROM sessions WHERE token=$1", hash(c.Value))
	}
	http.SetCookie(w, cookie("", -1))
	w.Header().Set("Clear-Site-Data", `"storage"`)
	http.Redirect(w, r, a.origin, 303)
}
