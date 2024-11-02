package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	_ "github.com/lib/pq"
	"golang.org/x/crypto/bcrypt"
)

var db *sql.DB

func createTables() {
	// Check if tables already exist
	var exists bool
	err := db.QueryRow("SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'users')").Scan(&exists)
	if err != nil {
		log.Fatalf("Error checking if tables exist: %v", err)
	}

	if exists {
		log.Println("Tables already exist, skipping creation")
		return
	}

	// Create users table
	createUsersTableSQL := `CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password_hash TEXT NOT NULL
    );`

	_, err = db.Exec(createUsersTableSQL)
	if err != nil {
		log.Fatalf("Error creating users table: %v", err)
	}

	// Create books table
	createBooksTableSQL := `CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        title VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`

	_, err = db.Exec(createBooksTableSQL)
	if err != nil {
		log.Fatalf("Error creating books table: %v", err)
	}

	// Create feedback table
	createFeedbackTableSQL := `CREATE TABLE IF NOT EXISTS feedback (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) NULL,
        likes TEXT,
        dislikes TEXT,
        recommendation BOOLEAN,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`

	_, err = db.Exec(createFeedbackTableSQL)
	if err != nil {
		log.Fatalf("Error creating feedback table: %v", err)
	}

	log.Println("Tables created successfully")
}

// Handler functions
func registerUser(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	// Handle preflight request
	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	var user struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}

	if err := json.NewDecoder(r.Body).Decode(&user); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// Hash password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(user.Password), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, "Error hashing password", http.StatusInternalServerError)
		return
	}

	// Insert user into database
	_, err = db.Exec(`
		INSERT INTO users (username, password_hash)
		VALUES ($1, $2)
	`, user.Username, string(hashedPassword))

	if err != nil {
		if strings.Contains(err.Error(), "unique constraint") {
			http.Error(w, "Username already exists", http.StatusConflict)
			return
		}
		http.Error(w, "Error creating user", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusCreated)
}

func loginUser(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	// Handle preflight request
	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	var creds struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}

	if err := json.NewDecoder(r.Body).Decode(&creds); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	var user struct {
		ID           int
		PasswordHash string
	}

	err := db.QueryRow(`
		SELECT id, password_hash 
		FROM users 
		WHERE username = $1
	`, creds.Username).Scan(&user.ID, &user.PasswordHash)

	if err == sql.ErrNoRows {
		http.Error(w, "Invalid credentials", http.StatusUnauthorized)
		return
	} else if err != nil {
		http.Error(w, "Database error", http.StatusInternalServerError)
		return
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(creds.Password)); err != nil {
		http.Error(w, "Invalid credentials", http.StatusUnauthorized)
		return
	}

	// Return user ID on successful login
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]int{"user_id": user.ID})
}

func addBook(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	// Handle preflight request
	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	var book struct {
		UserID      int     `json:"user_id"`
		Title       string  `json:"title"`
		Description string  `json:"description"`
		Price       float64 `json:"price"`
	}

	if err := json.NewDecoder(r.Body).Decode(&book); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	var bookID int
	err := db.QueryRow(`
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

func getBooks(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
	w.Header().Set("Access-Control-Allow-Methods", "GET")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	rows, err := db.Query(`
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

func getBooksByTag(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
	w.Header().Set("Access-Control-Allow-Methods", "GET")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	tag := r.URL.Query().Get("tag")
	if tag == "" {
		http.Error(w, "Tag parameter required", http.StatusBadRequest)
		return
	}

	rows, err := db.Query(`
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

func addFeedback(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	// Handle preflight request
	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	var feedback struct {
		UserID         *int   `json:"user_id"` // Make UserID optional by using pointer
		Likes          string `json:"likes"`
		Dislikes       string `json:"dislikes"`
		Recommendation bool   `json:"recommendation"`
	}

	if err := json.NewDecoder(r.Body).Decode(&feedback); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	_, err := db.Exec(`
		INSERT INTO feedback (user_id, likes, dislikes, recommendation)
		VALUES ($1, $2, $3, $4)
	`, feedback.UserID, feedback.Likes, feedback.Dislikes, feedback.Recommendation)

	if err != nil {
		http.Error(w, "Error adding feedback", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusCreated)
}

func getFeedback(w http.ResponseWriter, r *http.Request) {
	// Set CORS headers
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
	w.Header().Set("Access-Control-Allow-Methods", "GET")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	rows, err := db.Query(`
		SELECT f.id, f.likes, f.dislikes, f.recommendation, f.created_at, u.username
		FROM feedback f
		LEFT JOIN users u ON f.user_id = u.id
		ORDER BY f.created_at DESC
	`)
	if err != nil {
		http.Error(w, "Error fetching feedback", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var feedbacks []map[string]interface{}
	for rows.Next() {
		var (
			id             int
			likes          string
			dislikes       string
			recommendation bool
			createdAt      time.Time
			username       sql.NullString
		)

		err := rows.Scan(&id, &likes, &dislikes, &recommendation, &createdAt, &username)
		if err != nil {
			continue
		}

		feedback := map[string]interface{}{
			"id":             id,
			"likes":          likes,
			"dislikes":       dislikes,
			"recommendation": recommendation,
			"created_at":     createdAt.Format(time.RFC3339),
			"username":       username.String,
		}
		feedbacks = append(feedbacks, feedback)
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(feedbacks)
}

func main() {
	// Use environment variables from docker-compose
	connStr := fmt.Sprintf("user=%s password=%s dbname=%s host=postgres sslmode=disable",
		os.Getenv("POSTGRES_USER"),
		os.Getenv("POSTGRES_PASSWORD"),
		os.Getenv("POSTGRES_DB"))

	var err error
	db, err = sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	// Test database connection
	err = db.Ping()
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	// Create tables
	createTables()

	// Define handlers
	http.HandleFunc("/register", registerUser)
	http.HandleFunc("/login", loginUser)
	http.HandleFunc("/addBook", addBook)
	http.HandleFunc("/getBooks", getBooks)
	http.HandleFunc("/getBooksByTag", getBooksByTag)
	http.HandleFunc("/addFeedback", addFeedback)
	http.HandleFunc("/getFeedback", getFeedback)

	// Add default route with CORS headers
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		// Set CORS headers
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
		w.Header().Set("Access-Control-Allow-Methods", "GET")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		response := map[string]string{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(response)
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	fmt.Printf("Server started on port %s\n", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
