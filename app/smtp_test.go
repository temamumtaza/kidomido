package main

import (
	"bufio"
	"context"
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"net"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestSMTP(t *testing.T) {
	fixture := httptest.NewTLSServer(nil)
	certificate := fixture.TLS.Certificates[0]
	roots := x509.NewCertPool()
	roots.AddCert(fixture.Certificate())
	fixture.Close()
	t.Setenv("EMAIL_PROVIDER", "smtp")
	t.Setenv("EMAIL_FROM", "otp@example.org")
	t.Setenv("SMTP_HOST", "127.0.0.1")
	t.Setenv("SMTP_USERNAME", "test")
	t.Setenv("SMTP_PASSWORD", "dummy")
	t.Setenv("RESEND_API_KEY", "unused")
	t.Setenv("SMTP_PORT", "587")
	t.Setenv("SMTP_SECURITY", "none")
	if emailSender() != nil {
		t.Fatal("unsafe transport or provider fallback")
	}
	for _, mode := range []string{"tls", "starttls", "noTLS", "untrusted"} {
		t.Run(mode, func(t *testing.T) {
			ln, err := net.Listen("tcp", "127.0.0.1:0")
			if err != nil {
				t.Fatal(err)
			}
			defer ln.Close()
			t.Setenv("SMTP_PORT", fmt.Sprint(ln.Addr().(*net.TCPAddr).Port))
			t.Setenv("SMTP_SECURITY", "starttls")
			if mode == "tls" || mode == "untrusted" {
				t.Setenv("SMTP_SECURITY", "tls")
			}
			s := emailSender().(*relay)
			if mode != "untrusted" {
				s.roots = roots
			}
			done := make(chan bool, 1)
			go func() {
				conn, e := ln.Accept()
				if e != nil {
					done <- false
					return
				}
				defer conn.Close()
				conn.SetDeadline(time.Now().Add(3 * time.Second))
				ok := false
				defer func() { done <- ok }()
				upgrade := func() { conn = tls.Server(conn, &tls.Config{Certificates: []tls.Certificate{certificate}}) }
				if s.implicit {
					upgrade()
				}
				reader := bufio.NewReader(conn)
				send := func(line string) { fmt.Fprint(conn, line+"\r\n") }
				read := func() string { v, _ := reader.ReadString('\n'); return strings.TrimSpace(v) }
				send("220 mock")
				if !strings.HasPrefix(read(), "EHLO ") {
					ok = mode == "untrusted"
					return
				}
				if mode == "noTLS" {
					send("250 AUTH PLAIN")
					ok = read() == ""
					return
				}
				if !s.implicit {
					send("250-mock\r\n250 STARTTLS")
					if read() != "STARTTLS" {
						return
					}
					send("220 TLS")
					upgrade()
					reader = bufio.NewReader(conn)
					if !strings.HasPrefix(read(), "EHLO ") {
						return
					}
				}
				if mode == "tls" {
					send("250-mock\r\n250 AUTH LOGIN")
					if read() != "AUTH LOGIN" {
						return
					}
					send("334 VXNlcm5hbWU6")
					if read() != "dGVzdA==" {
						return
					}
					send("334 UGFzc3dvcmQ6")
					if read() != "ZHVtbXk=" {
						return
					}
				} else {
					send("250-mock\r\n250 AUTH PLAIN")
					if !strings.HasPrefix(read(), "AUTH PLAIN ") {
						return
					}
				}
				send("235 accepted")
				if !strings.HasPrefix(read(), "MAIL FROM:<otp@example.org>") {
					return
				}
				send("250 ok")
				if read() != "RCPT TO:<bunda@example.org>" {
					return
				}
				send("250 ok")
				if read() != "DATA" {
					return
				}
				send("354 data")
				var msg strings.Builder
				for range 35 {
					line := read()
					if line == "." {
						break
					}
					msg.WriteString(line)
				}
				if !strings.Contains(msg.String(), "123456") {
					return
				}
				send("250 accepted")
				ok = read() == "QUIT"
				send("221 bye")
			}()
			err = s.SendOTP(context.Background(), "bunda@example.org", "123456")
			if (err == nil) != (mode == "tls" || mode == "starttls") || !<-done {
				t.Fatalf("SMTP handshake failed: %v", err)
			}
		})
	}
}
