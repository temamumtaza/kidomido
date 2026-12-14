package main

import (
	"context"
	"crypto/tls"
	"crypto/x509"
	"errors"
	"fmt"
	"net"
	"net/smtp"
	"strconv"
	"strings"
	"time"
)

type relay struct {
	host, addr, user, password, from string
	implicit                         bool
	roots                            *x509.CertPool
}

func smtpSender(from string) Sender {
	host, user, pass := strings.TrimSpace(env("SMTP_HOST")), env("SMTP_USERNAME"), env("SMTP_PASSWORD")
	port, e := strconv.Atoi(env("SMTP_PORT"))
	mode := env("SMTP_SECURITY")
	if mode == "" {
		mode = "starttls"
		if port == 465 {
			mode = "tls"
		}
	}
	if from == "" || host == "" || strings.ContainsAny(host, " /:@\r\n") || user == "" || pass == "" || e != nil || port < 1 || port > 65535 || (mode != "tls" && mode != "starttls") {
		return nil
	}
	return &relay{host: host, addr: net.JoinHostPort(host, strconv.Itoa(port)), user: user, password: pass, from: from, implicit: mode == "tls"}
}

// Some authenticated relays advertise LOGIN only.
type loginAuth struct {
	s    *relay
	step int
}

func (a *loginAuth) Start(server *smtp.ServerInfo) (string, []byte, error) {
	if !server.TLS || server.Name != a.s.host {
		return "", nil, errors.New("invalid SMTP peer")
	}
	return "LOGIN", nil, nil
}
func (a *loginAuth) Next(_ []byte, more bool) ([]byte, error) {
	if !more {
		return nil, nil
	}
	a.step++
	switch a.step {
	case 1:
		return []byte(a.s.user), nil
	case 2:
		return []byte(a.s.password), nil
	}
	return nil, errors.New("unexpected SMTP challenge")
}

func (s *relay) SendOTP(ctx context.Context, to, code string) error {
	if to == "" || normalizeEmail(to) != to {
		return errors.New("invalid recipient")
	}
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	raw, e := (&net.Dialer{}).DialContext(ctx, "tcp", s.addr)
	if e != nil {
		return errors.New("SMTP connection failed")
	}
	defer raw.Close()
	stop := context.AfterFunc(ctx, func() { raw.Close() })
	defer stop()
	deadline, _ := ctx.Deadline()
	if raw.SetDeadline(deadline) != nil {
		return errors.New("SMTP timeout setup failed")
	}
	cfg := &tls.Config{MinVersion: tls.VersionTLS12, ServerName: s.host, RootCAs: s.roots}
	conn := raw
	if s.implicit {
		conn = tls.Client(raw, cfg)
	}
	c, e := smtp.NewClient(conn, s.host)
	if e != nil {
		return errors.New("SMTP greeting failed")
	}
	defer c.Close()
	if !s.implicit {
		if ok, _ := c.Extension("STARTTLS"); !ok || c.StartTLS(cfg) != nil {
			return errors.New("SMTP STARTTLS required")
		}
	}
	if _, secure := c.TLSConnectionState(); !secure {
		return errors.New("SMTP TLS required")
	}
	_, methods := c.Extension("AUTH")
	var auth smtp.Auth
	for _, method := range strings.Fields(strings.ToUpper(methods)) {
		if method == "PLAIN" {
			auth = smtp.PlainAuth("", s.user, s.password, s.host)
			break
		}
		if method == "LOGIN" {
			auth = &loginAuth{s: s}
		}
	}
	if auth == nil || c.Auth(auth) != nil {
		return errors.New("SMTP authentication failed")
	}
	if c.Mail(s.from) != nil || c.Rcpt(to) != nil {
		return errors.New("SMTP envelope refused")
	}
	body, e := c.Data()
	if e != nil {
		return errors.New("SMTP data refused")
	}
	_, domain, _ := strings.Cut(s.from, "@")
	_, e = fmt.Fprintf(body, "From: Kidomido <%s>\r\nTo: <%s>\r\nDate: %s\r\nMessage-ID: <%s@%s>\r\nSubject: Kode verifikasi Kidomido\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n%s\r\n", s.from, to, time.Now().Format(time.RFC1123Z), token(), domain, strings.ReplaceAll(otpBody(code), "\n", "\r\n"))
	if e != nil || body.Close() != nil {
		return errors.New("SMTP delivery not accepted")
	}
	// DATA acknowledgement is final even if the relay disconnects during QUIT.
	_ = c.Quit()
	return nil
}
