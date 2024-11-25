package models

import "time"

// Book represents a book in the system.
type Book struct {
	ID          int       `json:"id"`          // The book's ID (Primary Key)
	UserID      int       `json:"user_id"`     // The ID of the user associated with the book (Foreign Key to `users`)
	Title       string    `json:"title"`       // The title of the book
	Description string    `json:"description"` // A description of the book
	Price       float64   `json:"price"`       // The price of the book
	Picture     []byte    `json:"picture"`     // The picture of the book
	CreatedAt   time.Time `json:"created_at"`  // Timestamp of when the book was created
}
