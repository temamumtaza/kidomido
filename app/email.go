package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/mail"
	"strings"
)

func normalizeEmail(raw string) string {
	s := strings.ToLower(strings.TrimSpace(raw))
	if len(s) > 254 || strings.ContainsAny(s, "\r\n\t ,;<>") {
		return ""
	}
	address, err := mail.ParseAddress(s)
	if err != nil || address.Address != s {
		return ""
	}
	local, domain, _ := strings.Cut(s, "@")
	if len(local) > 64 || !strings.Contains(domain, ".") || strings.ContainsAny(domain, "[]:") {
		return ""
	}
	return s
}

type resend struct {
	key, from string
	http      *http.Client
}

func emailSender() Sender {
	from := normalizeEmail(env("EMAIL_FROM"))
	switch env("EMAIL_PROVIDER") {
	case "smtp":
		return smtpSender(from)
	case "", "resend":
	default:
		return nil
	}
	key := env("RESEND_API_KEY")
	if key == "" || from == "" {
		return nil
	}
	return &resend{key, from, client}
}

func (s *resend) SendOTP(ctx context.Context, to, code string) error {
	payload, _ := json.Marshal(obj{"from": "Kidomido <" + s.from + ">", "to": []string{to}, "subject": "Kode verifikasi Kidomido", "text": otpBody(code)})
	req, e := http.NewRequestWithContext(ctx, "POST", "https://api.resend.com/emails", bytes.NewReader(payload))
	if e != nil {
		return e
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+s.key)
	res, e := s.http.Do(req)
	if e != nil {
		return errors.New("email transport failed")
	}
	defer res.Body.Close()
	var ack struct{ ID string }
	if res.StatusCode/100 != 2 || json.NewDecoder(io.LimitReader(res.Body, 8192)).Decode(&ack) != nil || ack.ID == "" {
		return errors.New("email not accepted")
	}
	return nil
}

func otpBody(code string) string {
	return "Halo, Bunda.\n\nKode verifikasi Kidomido Bunda adalah " + code + ". Kode berlaku 5 menit dan hanya bisa dipakai sekali.\n\nJangan bagikan kode ini kepada siapa pun, termasuk tim Kidomido. Jika Bunda tidak meminta kode, abaikan email ini."
}
