package main

import (
	"context"
	"crypto/sha512"
	"encoding/hex"
	"encoding/json"
	"github.com/jackc/pgx/v5/pgxpool"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"strings"
	"sync"
	"testing"
)

type fake struct{ code string }

func (f *fake) SendOTP(_ context.Context, _, code string) error { f.code = code; return nil }
func TestIntegration(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("set TEST_DATABASE_URL to local throwaway database")
	}
	ctx := context.Background()
	c, e := pgxpool.ParseConfig(dsn)
	if e != nil {
		t.Fatal("bad test connection")
	}
	schema := "test_" + token()[:10]
	c.ConnConfig.RuntimeParams["search_path"] = schema
	db, e := pgxpool.NewWithConfig(ctx, c)
	if e != nil {
		t.Fatal("database setup")
	}
	defer db.Close()
	if _, e = db.Exec(ctx, "CREATE SCHEMA "+schema); e != nil {
		t.Fatal(e)
	}
	defer db.Exec(ctx, "DROP SCHEMA "+schema+" CASCADE")
	if _, e = db.Exec(ctx, string(read("schema.sql"))); e != nil {
		t.Fatal(e)
	}
	f := &fake{}
	a := app{db: db, origin: "https://example.test", member: "https://example.test", key: token(), merchant: "test", sender: f}
	t.Setenv("SESSION_SECRET", token())
	h := a.routes()
	var session *http.Cookie
	request := func(path, body string) *httptest.ResponseRecorder {
		method := "GET"
		if body != "" {
			method = "POST"
		}
		r := httptest.NewRequest(method, a.origin+path, strings.NewReader(body))
		r.Header.Set("Origin", a.origin)
		r.Header.Set("Content-Type", "application/x-www-form-urlencoded")
		if session != nil {
			r.AddCookie(session)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		return w
	}
	check := func(w *httptest.ResponseRecorder, status int) {
		t.Helper()
		if w.Code != status {
			t.Fatalf("expected %d got %d", status, w.Code)
		}
	}
	email := url.Values{"email": {"Bunda+Test@Example.com"}}.Encode()
	check(request("/otp", "email=081234567890"), 400)
	check(request("/otp", email), 200)
	email = url.Values{"email": {"bunda+test@example.com"}}.Encode()
	if len(f.code) != 6 {
		t.Fatal("OTP")
	}
	check(request("/verify", email+"&code=bad"), 401)
	auth := request("/verify", email+"&code="+f.code)
	check(auth, 303)
	session = auth.Result().Cookies()[0]
	if !session.Secure || !session.HttpOnly || session.SameSite != http.SameSiteLaxMode {
		t.Fatal("unsafe cookie")
	}
	check(request("/verify", email+"&code="+f.code), 401)
	check(request("/checkout/selesai", ""), 200)
	check(request("/materi/1.1", ""), 403)
	check(request("/video/1.1", ""), 403)
	_, e = db.Exec(ctx, `INSERT INTO orders(id,uid,course,extra,amount,attribution) SELECT 'test',id,'anti-gtm',false,109000,'{}' FROM users`)
	if e != nil {
		t.Fatal(e)
	}
	n := notification{ID: "test", StatusCode: "200", Amount: "109000.00", Transaction: "tx", Status: "settlement", Merchant: "test", Currency: "IDR"}
	post := func(n notification, sign bool) *httptest.ResponseRecorder {
		if sign {
			sum := sha512.Sum512([]byte(n.ID + n.StatusCode + n.Amount + a.key))
			n.Signature = hex.EncodeToString(sum[:])
		}
		b, _ := json.Marshal(n)
		return request(hook, string(b))
	}
	check(post(n, false), 403)
	bad := n
	bad.Amount = "1000"
	check(post(bad, true), 400)
	bad = n
	bad.Status = "pending"
	check(post(bad, true), 200)
	check(request("/materi/1.1", ""), 403)
	var wg sync.WaitGroup
	for range 5 {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if post(n, true).Code != 200 {
				t.Error("retry failed")
			}
		}()
	}
	wg.Wait()
	check(request("/materi/1.1", ""), 200)
	check(request("/bonus/food-journal-7-hari.pdf", ""), 403)
	check(request("/video/1.1", ""), 503)
	for range 2 {
		check(request("/progress/1.1", "ok"), 204)
	}
	for _, table := range []string{"payments", "progress", "events", "entitlements"} {
		var count int
		if e := db.QueryRow(ctx, "SELECT count(*) FROM "+table).Scan(&count); e != nil || count != 1 {
			t.Fatal(table, count, e)
		}
	}
	check(request("/progress/1.1", "scope=other&completed=false"), 403)
	check(request("/progress/1.1", "completed=false"), 204)
	if !strings.Contains(request("/belajar", "").Body.String(), `data-done=""`) {
		t.Fatal("completion not cleared")
	}
	check(request("/downloads/food-journal-7-hari.pdf", ""), 403)
	check(request("/alat", ""), 403)
	check(request("/kelas/anti-gtm/alat", ""), 403)
	for _, extra := range []bool{false, true} {
		if _, e := db.Exec(ctx, "UPDATE entitlements SET extra=$1", extra); e != nil {
			t.Fatal(e)
		}
		check(request("/course-ui/member.js", ""), 200)
		for _, l := range lessons {
			page := request(l.Path, "")
			check(page, 200)
			if !strings.Contains(page.Body.String(), `data-page="`+l.ID+`"`) {
				t.Fatal(l.Path)
			}
			unit := request("/course-ui/unit-"+l.ID+".js", "")
			check(unit, 200)
			if unit.Header().Get("Cache-Control") != "private, no-store" {
				t.Fatal("cache policy")
			}
		}
	}
	check(request("/downloads/food-journal-7-hari.pdf", ""), 200)
	check(request("/kelas/anti-gtm/alat", ""), 200)
	check(request("/bonus/food-journal-7-hari.pdf", ""), 200)
	check(request("/belajar", ""), 200)
	check(request("/logout", "ok"), 303)
	check(request("/course-ui/unit-1.1.js", ""), 401)
	check(request("/materi/1.1", ""), 401)
	check(request("/otp", email), 200)
	again := request("/verify", email+"&code="+f.code)
	check(again, 303)
	session = again.Result().Cookies()[0]
	check(request("/materi/1.1", ""), 200)
	check(request("/otp", email+"&plan=extra&method=va"), 200)
	review := request("/verify", email+"&code="+f.code+"&plan=extra&method=va")
	check(review, 200)
	if !strings.Contains(review.Body.String(), "Rp129.000") {
		t.Fatal("plan lost")
	}
	check(request("/otp", email), 429)
}
