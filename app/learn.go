package main

import (
	"bytes"
	"compress/gzip"
	"context"
	"fmt"
	"github.com/jackc/pgx/v5"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type VideoSigner interface {
	SignedManifest(context.Context, int64, string, time.Time) (string, error)
}

func (a *app) learn(w http.ResponseWriter, r *http.Request) {
	if a.member != a.origin && "https://"+r.Host != a.member {
		w.WriteHeader(404)
		return
	}
	ctx := r.Context()
	uid := a.user(r)
	path := r.URL.Path
	if uid == 0 {
		if _, ok := coursePages[path]; ok || strings.HasPrefix(path, "/kelas/") {
			http.Redirect(w, r, "/masuk", 303)
		} else {
			w.WriteHeader(401)
		}
		return
	}
	var extra bool
	err := a.db.QueryRow(ctx, "SELECT extra FROM entitlements WHERE uid=$1 AND course='anti-gtm'", uid).Scan(&extra)
	if err == pgx.ErrNoRows {
		w.WriteHeader(403)
		return
	}
	if err != nil {
		unavailable(w)
		return
	}
	id := r.PathValue("id")
	scope := digest(fmt.Sprintf("course:%d", uid))
	if asset := r.PathValue("asset"); asset != "" {
		serveCourseAsset(w, r, asset, extra)
		return
	}
	if page, ok := coursePages[path]; ok {
		if (page == "tools" || page == "hub") && !extra {
			w.WriteHeader(403)
			return
		}
		a.coursePage(w, r, uid, extra, page, scope)
		return
	}
	if strings.HasPrefix(path, "/bonus/") || strings.HasPrefix(path, "/downloads/") {
		if !extra {
			w.WriteHeader(403)
			return
		}
		b, e := files.ReadFile("bonus/" + id)
		if e != nil || !strings.HasSuffix(id, ".pdf") {
			w.WriteHeader(404)
			return
		}
		w.Header().Set("Content-Type", "application/pdf")
		w.Write(b)
		return
	}
	for _, lesson := range lessons {
		if lesson.ID != id && lesson.Path != path {
			continue
		}
		switch {
		case strings.HasPrefix(path, "/video/"):
			if a.video == nil {
				unavailable(w)
				return
			}
			raw, e := a.video.SignedManifest(ctx, uid, id, time.Now().Add(5*time.Minute))
			u, err := url.Parse(raw)
			if e != nil || err != nil || u.Scheme != "https" || u.Host == "" {
				unavailable(w)
				return
			}
			http.Redirect(w, r, raw, 302)
		case r.Method == "POST":
			if err := r.ParseForm(); err != nil {
				w.WriteHeader(400)
				return
			}
			if v := r.PostForm.Get("scope"); v != "" && v != scope {
				w.WriteHeader(403)
				return
			}
			q := "INSERT INTO progress(uid,course,lesson) VALUES($1,'anti-gtm',$2) ON CONFLICT DO NOTHING"
			if r.PostForm.Get("completed") == "false" {
				q = "DELETE FROM progress WHERE uid=$1 AND course='anti-gtm' AND lesson=$2"
			}
			_, e := a.db.Exec(ctx, q, uid, id)
			if e != nil {
				unavailable(w)
				return
			}
			w.WriteHeader(204)
		default:
			a.coursePage(w, r, uid, extra, lesson.ID, scope)
		}
		return
	}
	w.WriteHeader(404)
}

var coursePages = map[string]string{
	"/belajar": "library", "/belajar/anti-gtm": "library", "/dashboard": "dashboard",
	"/alat": "hub", "/kelas/anti-gtm/alat": "tools", "/kelas/anti-gtm/sumber": "sources", "/sertifikat": "certificate",
}

func (a *app) coursePage(w http.ResponseWriter, r *http.Request, uid int64, extra bool, page, scope string) {
	var done []string
	err := a.db.QueryRow(r.Context(), "SELECT array_agg(lesson) FROM progress WHERE uid=$1 AND course='anti-gtm'", uid).Scan(&done)
	if err != nil {
		unavailable(w)
		return
	}
	plan := "belajar"
	if extra {
		plan = "lengkap"
	}
	render(w, "course", obj{"Page": page, "UID": scope, "Done": strings.Join(done, ","), "Plan": plan, "Video": a.video != nil})
}

func serveCourseAsset(w http.ResponseWriter, r *http.Request, asset string, extra bool) {
	prefix := "basic-"
	if extra {
		prefix = "extra-"
	}
	mime := "text/javascript"
	if asset == "member.css" {
		prefix = ""
		mime = "text/css"
	} else if !strings.HasSuffix(asset, ".js") || strings.Contains(asset, "/") {
		w.WriteHeader(404)
		return
	}
	b, err := files.ReadFile("course/" + prefix + asset + ".gz")
	if err != nil {
		w.WriteHeader(404)
		return
	}
	w.Header().Set("Content-Type", mime)
	w.Header().Set("Vary", "Accept-Encoding")
	if strings.Contains(r.Header.Get("Accept-Encoding"), "gzip") {
		w.Header().Set("Content-Encoding", "gzip")
		w.Write(b)
		return
	}
	reader, err := gzip.NewReader(bytes.NewReader(b))
	if err != nil {
		unavailable(w)
		return
	}
	defer reader.Close()
	io.Copy(w, reader)
}
