package main

import (
	"context"
	"encoding/json"
	"io"
	"net/http"
	"strings"
	"testing"
)

type mailTransport func(*http.Request) (*http.Response, error)

func (f mailTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func TestEmail(t *testing.T) {
	for _, raw := range []string{"08123456789", "a@localhost", "Bunda <a@example.org>", "b@example.org\r\nCc:a@example.org", "b@example.com,second@example.com"} {
		if normalizeEmail(raw) != "" {
			t.Fatal("invalid email accepted")
		}
	}
	t.Setenv("EMAIL_PROVIDER", "resend")
	t.Setenv("RESEND_API_KEY", "test")
	t.Setenv("EMAIL_FROM", "")
	if emailSender() != nil {
		t.Fatal("missing configuration")
	}
	t.Setenv("EMAIL_FROM", "otp@example.org")
	sender := emailSender().(*resend)
	status := 200
	sender.http = &http.Client{Transport: mailTransport(func(req *http.Request) (*http.Response, error) {
		var msg struct {
			To   []string
			Text string
		}
		if req.URL.String() != "https://api.resend.com/emails" || req.Method != "POST" || req.Header.Get("Authorization") != "Bearer test" || json.NewDecoder(req.Body).Decode(&msg) != nil || len(msg.To) != 1 || msg.To[0] != "a@example.com" || !strings.Contains(msg.Text, "123456") {
			t.Fatal("resend request")
		}
		return &http.Response{StatusCode: status, Body: io.NopCloser(strings.NewReader(`{"id":"mock"}`))}, nil
	})}
	for _, status = range []int{200, 401, 429, 503} {
		err := sender.SendOTP(context.Background(), "a@example.com", "123456")
		if (err == nil) != (status == 200) {
			t.Fatal(status)
		}
	}
}
