package controllers

import (
	"backend/database"
	"backend/models"
	"backend/utils"
	"encoding/json"
	"net/http"
	"time"
)

func AddBook(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	utils.SetCustomCORSHeaders(w, "http://localhost:3000", "POST, OPTIONS", "Content-Type")

	// Handle preflight request
	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	// Declare a variable of type Book
	var book models.Book

	if err := json.NewDecoder(r.Body).Decode(&book); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	var bookID int
	err := database.Db.QueryRow(`
		INSERT INTO books (user_id, title, description, price)
		VALUES ($1, $2, $3, $4)
		RETURNING id
	`, book.UserID, book.Title, book.Description, book.Price).Scan(&bookID)

	if err != nil {
		http.Error(w, "Error creating book", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]int{"book_id": bookID})
}

func GetBooks(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	utils.SetCustomCORSHeaders(w, "http://localhost:3000", "GET", "Content-Type")

	rows, err := database.Db.Query(`
		SELECT b.id, b.title, b.description, b.price, b.created_at, u.username
		FROM books b
		JOIN users u ON b.user_id = u.id
		ORDER BY b.created_at DESC
	`)
	if err != nil {
		http.Error(w, "Error fetching books", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var books []map[string]interface{}
	for rows.Next() {
		var (
			id          int
			title       string
			description string
			price       float64
			createdAt   time.Time
			username    string
		)

		err := rows.Scan(&id, &title, &description, &price, &createdAt, &username)
		if err != nil {
			continue
		}

		book := map[string]interface{}{
			"id":          id,
			"title":       title,
			"description": description,
			"price":       price,
			"created_at":  createdAt.Format(time.RFC3339),
			"username":    username,
		}
		books = append(books, book)
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(books)
}

func GetBooksByTag(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	utils.SetCustomCORSHeaders(w, "http://localhost:3000", "GET", "Content-Type")

	tag := r.URL.Query().Get("tag")
	if tag == "" {
		http.Error(w, "Tag parameter required", http.StatusBadRequest)
		return
	}

	rows, err := database.Db.Query(`
		SELECT b.id, b.title, b.description, b.price, b.created_at, u.username
		FROM books b
		JOIN users u ON b.user_id = u.id
		WHERE b.title ILIKE $1 OR b.description ILIKE $1
		ORDER BY b.created_at DESC
	`, "%"+tag+"%")
	if err != nil {
		http.Error(w, "Error fetching books", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var books []map[string]interface{}
	for rows.Next() {
		var (
			id          int
			title       string
			description string
			price       float64
			createdAt   time.Time
			username    string
		)

		err := rows.Scan(&id, &title, &description, &price, &createdAt, &username)
		if err != nil {
			continue
		}

		book := map[string]interface{}{
			"id":          id,
			"title":       title,
			"description": description,
			"price":       price,
			"created_at":  createdAt.Format(time.RFC3339),
			"username":    username,
		}
		books = append(books, book)
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(books)
}
