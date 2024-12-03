package models

import "time"

// Feedback represents user feedback for books or services.
type Feedback struct {
	ID             int       `json:"id"`             // The feedback's ID (Primary Key)
	UserID         int       `json:"user_id"`        // The ID of the user who gave feedback (Foreign Key to `users`)
	Likes          string    `json:"likes"`          // Text of what the user liked
	Dislikes       string    `json:"dislikes"`       // Text of what the user disliked
	Recommendation bool      `json:"recommendation"` // Whether the user recommends the product or not
	CreatedAt      time.Time `json:"created_at"`     // Timestamp for when the feedback was created
}

// Book represents a book in the system.
type Book struct {
	ID          int       `json:"id"`          // The book's ID (Primary Key)
	UserID      int       `json:"user_id"`     // The ID of the user associated with the book
	Title       string    `json:"title"`       // The title of the book
	Author      string    `json:"author"`      // The author of the book
	Description string    `json:"description"` // A description of the book
	Category    string    `json:"category"`    // Book category
	Price       float64   `json:"price"`       // The price of the book
	Picture     []byte    `json:"picture"`     // The picture of the book
	PictureURL  string    `json:"picture_url"` // URL for the book's picture
	CreatedAt   time.Time `json:"created_at"`  // Timestamp of when the book was created
}

type User struct {
	ID           int       `json:"id"`            // The user's ID (Primary Key)
	Username     string    `json:"username"`      // The user's username
	PasswordHash string    `json:"password_hash"` // The hashed password for the user
	CreatedAt    time.Time `json:"created_at"`    // Timestamp for when the user was created (optional, if you're tracking creation time)
	Password     string    `json:"password"`      // password
}
