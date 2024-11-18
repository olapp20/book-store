package middleware

import (
	"net/http"

	"github.com/gorilla/sessions"
)

func IsAuthenticated(store *sessions.CookieStore, next http.Handler) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		session, err := store.Get(r, "session-name")
		if err != nil {
			http.Error(w, "Session error", http.StatusInternalServerError)
			return
		}

		if auth, ok := session.Values["user_id"].(int); !ok || auth == 0 {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		next.ServeHTTP(w, r)
	}
}
