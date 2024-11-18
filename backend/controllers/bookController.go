package controllers

import (
	"backend/database"
	"backend/models"
	"backend/utils"
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"io"
	"net/http"
	"strconv"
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

	// Parse multipart form data with 10MB max memory
	err := r.ParseMultipartForm(10 << 20)
	if err != nil {
		http.Error(w, "Error parsing form data", http.StatusBadRequest)
		return
	}

	// Get book data from form
	var book models.Book
	var userID interface{}
	userIDStr := r.FormValue("user_id")
	if userIDStr == "" {
		userID = nil
	} else {
		parsedID, err := strconv.Atoi(userIDStr)
		if err != nil {
			http.Error(w, "Invalid user ID", http.StatusBadRequest)
			return
		}
		userID = parsedID
	}
	book.Title = r.FormValue("title")
	book.Description = r.FormValue("description")
	book.Price, err = strconv.ParseFloat(r.FormValue("price"), 64)
	if err != nil {
		http.Error(w, "Invalid price", http.StatusBadRequest)
		return
	}

	// Get picture file
	file, _, err := r.FormFile("picture")
	if err != nil && err != http.ErrMissingFile {
		http.Error(w, "Error retrieving picture file", http.StatusBadRequest)
		return
	}

	var pictureBytes []byte
	if file != nil {
		defer file.Close()
		pictureBytes, err = io.ReadAll(file)
		if err != nil {
			http.Error(w, "Error reading picture file", http.StatusInternalServerError)
			return
		}
	}

	var bookID int
	err = database.Db.QueryRow(`
		INSERT INTO books (user_id, title, description, price, picture)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id
	`, userID, book.Title, book.Description, book.Price, pictureBytes).Scan(&bookID)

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
		SELECT b.id, b.title, b.description, b.price, b.picture, b.created_at, u.username
		FROM books b
		LEFT JOIN users u ON b.user_id = u.id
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
			picture     []byte
			createdAt   time.Time
			username    sql.NullString
		)

		err := rows.Scan(&id, &title, &description, &price, &picture, &createdAt, &username)
		if err != nil {
			continue
		}

		pictureBase64 := ""
		if len(picture) > 0 {
			pictureBase64 = base64.StdEncoding.EncodeToString(picture)
		}

		book := map[string]interface{}{
			"id":          id,
			"title":       title,
			"description": description,
			"price":       price,
			"picture":     pictureBase64,
			"created_at":  createdAt.Format(time.RFC3339),
			"username":    username.String,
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
		SELECT b.id, b.title, b.description, b.price, b.picture, b.created_at, u.username
		FROM books b
		LEFT JOIN users u ON b.user_id = u.id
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
			picture     []byte
			createdAt   time.Time
			username    sql.NullString
		)

		err := rows.Scan(&id, &title, &description, &price, &picture, &createdAt, &username)
		if err != nil {
			continue
		}

		pictureBase64 := ""
		if len(picture) > 0 {
			pictureBase64 = base64.StdEncoding.EncodeToString(picture)
		}

		book := map[string]interface{}{
			"id":          id,
			"title":       title,
			"description": description,
			"price":       price,
			"picture":     pictureBase64,
			"created_at":  createdAt.Format(time.RFC3339),
			"username":    username.String,
		}
		books = append(books, book)
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(books)
}
