package main

import (
	"backend/config"
	"backend/database"
	"backend/routers"
	"fmt"
	"log"
	"net/http"

	"github.com/gorilla/sessions"
)

var store *sessions.CookieStore

func init() {

	// Initialize session store with secret key
	sessionSecret := config.LoadConfig().SessionSecret
	store = sessions.NewCookieStore([]byte(sessionSecret))

	// Configure session store
	store.Options = &sessions.Options{
		Path:     "/",
		MaxAge:   86400 * 7, // 7 days
		HttpOnly: true,
		Secure:   false, // Set to true in production with HTTPS
		SameSite: http.SameSiteLaxMode,
	}
}

func main() {

	port := config.LoadConfig().BackendPort
	// Connect to PostgreSQL database
	database.ConnectToDatabase()
	// Create tables (if needed)
	database.CreateTables()
	// Create default admin user
	database.CreateDefaultUser(0, "Admin", "admin")
	database.CreateDefaultUser(1, "Kasutaja", "Parool123")
	// Fill book tables (if needed)
	database.FillBooksTable("databaseData")

	// Setup routes
	routers.SetupRoutes(store)

	fmt.Printf("Server started on port %s\n", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))

}
