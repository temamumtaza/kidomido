package main

import (
	"context"
	"embed"
	"encoding/json"
	"fmt"
	"github.com/jackc/pgx/v5/pgxpool"
	"html/template"
	"log"
	"net/http"
	"os"
	"strings"
	"time"
)

//go:embed static views schema.sql course bonus
var files embed.FS
var views = template.Must(template.New("pages").Funcs(funcs()).ParseFS(files, "views/*"))

type Lesson struct {
	ID, Title, Path string
}

var lessons []Lesson
var env = os.Getenv

type app struct {
	db                                       *pgxpool.Pool
	sender                                   Sender
	origin, member, key, merchant, api, snap string
	video                                    VideoSigner
}

func read(p string) []byte {
	b, e := files.ReadFile(p)
	if e != nil {
		panic(e)
	}
	return b
}
func init() {
	if json.Unmarshal(read("course/routes.json"), &lessons) != nil || len(lessons) != 27 {
		panic("lesson inventory")
	}
}
func main() {
	a := &app{sender: emailSender(), origin: env("PUBLIC_URL"), member: env("MEMBER_URL")}
	if a.member == "" {
		a.member = a.origin
	}
	if len(env("SESSION_SECRET")) < 32 || a.origin == "" {
		log.Fatal("PUBLIC_URL and SESSION_SECRET required")
	}
	if mode := env("MIDTRANS_ENV"); mode == "production" || mode == "sandbox" {
		prefix := "MIDTRANS_" + strings.ToUpper(mode) + "_"
		a.key = env(prefix + "SERVER_KEY")
		a.merchant = env(prefix + "MERCHANT_ID")
		sub := ""
		if mode == "sandbox" {
			sub = "sandbox."
		}
		a.api = "https://api." + sub + "midtrans.com"
		a.snap = "https://app." + sub + "midtrans.com"
	}
	ctx := context.Background()
	var e error
	a.db, e = pgxpool.New(ctx, env("DATABASE_URL"))
	if e != nil {
		log.Fatal("Database configuration invalid")
	}
	defer a.db.Close()
	if _, e = a.db.Exec(ctx, string(read("schema.sql"))); e != nil {
		log.Fatal("Cannot initialize schema")
	}
	go a.dispatch()
	addr := env("ADDR")
	if addr == "" {
		addr = ":8080"
	}
	s := http.Server{Addr: addr, Handler: a.routes(), ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 15 * time.Second, WriteTimeout: 22 * time.Second, IdleTimeout: 60 * time.Second}
	log.Fatal(s.ListenAndServe())
}

const hook = "/api/payments/midtrans/notification"

func (a *app) routes() http.Handler {
	m := http.NewServeMux()
	m.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		ctx, c := context.WithTimeout(r.Context(), 2*time.Second)
		defer c()
		if a.db.Ping(ctx) != nil {
			w.WriteHeader(503)
			return
		}
		fmt.Fprint(w, "ok")
	})
	m.Handle("GET /static/", http.FileServerFS(files))
	m.HandleFunc("GET /sw.js", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/javascript")
		w.Write(read("static/sw.js"))
	})
	for p, name := range map[string]string{"/{$}": "home", "/kelas/anti-gtm": "sales", "/masuk": "login", "/checkout/selesai": "finish", "/checkout/gagal": "failed"} {
		m.HandleFunc("GET "+p, func(w http.ResponseWriter, r *http.Request) {
			if name == "home" && a.member != a.origin && "https://"+r.Host == a.member {
				http.Redirect(w, r, "/belajar", 303)
				return
			}
			if name == "home" || name == "sales" {
				w.Header().Set("Cache-Control", "public, max-age=60, s-maxage=900")
			}
			render(w, name, map[string]any{"Member": a.member, "Pixel": env("META_PIXEL_ID"), "Plan": r.URL.Query().Get("plan"), "Public": a.origin})
		})
	}
	for path := range coursePages {
		m.HandleFunc("GET "+path, a.learn)
	}
	m.HandleFunc("POST /otp", a.otp)
	m.HandleFunc("POST /verify", a.verify)
	m.HandleFunc("POST /logout", a.logout)
	m.HandleFunc("POST /checkout", a.checkout)
	m.HandleFunc("POST "+hook, a.notify)
	m.Handle("GET /katalog", http.RedirectHandler(a.origin+"/#katalog", 302))
	m.HandleFunc("GET /brand/{file}", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFileFS(w, r, files, "static/"+r.PathValue("file"))
	})
	for _, p := range []string{"GET /course-ui/{asset}", "GET /kelas/anti-gtm/{module}/{lesson}", "GET /downloads/{id}", "GET /materi/{id}", "GET /video/{id}", "POST /progress/{id}", "GET /bonus/{id}"} {
		m.HandleFunc(p, a.learn)
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h := w.Header()
		h.Set("Cache-Control", "private, no-store")
		h.Set("Referrer-Policy", "same-origin")
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("X-Frame-Options", "DENY")
		if strings.HasPrefix(r.URL.Path, "/static/") {
			h.Set("Cache-Control", "public, max-age=3600")
		}
		if r.Method == "POST" {
			r.Body = http.MaxBytesReader(w, r.Body, 65536)
			if r.URL.Path != hook {
				origin := r.Header.Get("Origin")
				if origin == "" || origin != a.origin && origin != a.member {
					w.WriteHeader(403)
					return
				}
			}
		}
		if a.member != a.origin {
			member := strings.TrimPrefix(a.member, "https://")
			if r.Host == member && r.URL.Path == "/kelas/anti-gtm" {
				http.Redirect(w, r, a.origin+r.URL.Path, 302)
				return
			}
		}
		m.ServeHTTP(w, r)
	})
}
func render(w http.ResponseWriter, name string, v any) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if e := views.ExecuteTemplate(w, name, v); e != nil {
		log.Print("template failed: ", name)
	}
}
func unavailable(w http.ResponseWriter) {
	http.Error(w, "Layanan belum tersedia. Coba lagi nanti, Bunda.", 503)
}
func funcs() template.FuncMap {
	return template.FuncMap{
		"home": func(m string) obj { return obj{"Home": m} },
		"catalog": func() any {
			return []obj{{"Icon": "bowl", "Title": "Anti-GTM", "Live": true}, {"Icon": "moon", "Title": "Rutinitas tidur"}, {"Icon": "speech", "Title": "Belajar bicara"}}
		},
		"modules": func() any {
			return []obj{
				{"Title": "01   Mengenali pola penolakan", "Body": "Bedakan saat si kecil kenyang, terdistraksi, atau belum nyaman dengan makanan baru."},
				{"Title": "02   Mencari penyebab", "Body": "Amati jarak minum susu, perubahan tekstur, dan tanda tidak nyaman saat makan."},
				{"Title": "03   Menyiapkan MPASI", "Body": "Sesuaikan porsi dan tekstur dengan keterampilan makan si kecil."},
				{"Title": "04   Praktik di meja makan", "Body": "Susun rutinitas bersama pengasuh dan coba kalimat yang tidak menekan."},
				{"Title": "05   Kapan ke dokter?", "Body": "Kenali tanda bahaya dan siapkan catatan untuk konsultasi."},
			}
		},
	}
}
