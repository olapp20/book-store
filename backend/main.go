package main

import (
	"backend/database"
	"backend/routers"
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/gorilla/sessions"
)

var store = sessions.NewCookieStore([]byte(os.Getenv("SESSION_SECRET")))

func main() {
	// Connect to PostgreSQL database
	database.ConnectToDatabase()
	// Create tables (if needed)
	database.CreateTables()
	// Setup routes
	routers.SetupRoutes(store)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	fmt.Printf("Server started on port %s\n", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
