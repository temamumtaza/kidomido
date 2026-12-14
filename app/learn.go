package main

import (
	"context"
	"github.com/jackc/pgx/v5"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type VideoSigner interface {
	SignedManifest(context.Context, int64, string, time.Time) (string, error)
}

func (a *app) learn(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	uid := a.user(r)
	path := r.URL.Path
	if uid == 0 {
		if path == "/belajar" {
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
	if path == "/belajar" {
		done := map[string]bool{}
		rows, e := a.db.Query(ctx, "SELECT lesson FROM progress WHERE uid=$1 AND course='anti-gtm'", uid)
		if e != nil {
			unavailable(w)
			return
		}
		defer rows.Close()
		for rows.Next() {
			var k string
			if rows.Scan(&k) != nil {
				unavailable(w)
				return
			}
			done[k] = true
		}
		list, _ := files.ReadDir("bonus")
		render(w, "library", obj{"All": lessons, "Extra": extra, "Done": done, "PDF": list})
		return
	}
	if strings.HasPrefix(path, "/bonus/") {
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
		if lesson.ID != id {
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
			_, e := a.db.Exec(ctx, "INSERT INTO progress(uid,course,lesson) VALUES($1,'anti-gtm',$2) ON CONFLICT DO NOTHING", uid, id)
			if e != nil {
				unavailable(w)
				return
			}
			w.WriteHeader(204)
		default:
			render(w, "lesson", obj{"Lesson": lesson, "Video": a.video != nil, "Scope": digest("offline:" + r.Header.Get("Cookie"))})
		}
		return
	}
	w.WriteHeader(404)
}
