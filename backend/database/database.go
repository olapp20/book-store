package database

import (
	"database/sql"
	"fmt"
	"log"
)

var Db *sql.DB

var userTableCreation = `CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password_hash TEXT NOT NULL
    );`

var booksTableCreation = `CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        title VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`
var feedbackTableCreation = `CREATE TABLE IF NOT EXISTS feedback (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) NULL,
        likes TEXT,
        dislikes TEXT,
        recommendation BOOLEAN,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`

func CreateUsersTableSQL() {
	createTableSQL("users")
}
func CreateBooksTableSQL() {
	createTableSQL("books")
}
func CreateFeedbackTableSQL() {
	createTableSQL("feedback")
}
func GetSqlErrNoRows() error {
	return sql.ErrNoRows
}
func tableExists(tablename string) (bool, error) {
	// Check if tables already exist
	var exists bool
	query := fmt.Sprintf("SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = '%s')", tablename)
	err := Db.QueryRow(query, tablename).Scan(&exists)

	if err != nil {
		log.Printf("Error checking if table exists: %v", err)
		return false, err
	}

	if exists {
		log.Println("Table exists, skipping creation")
		return true, nil
	}
	log.Println("Table does not exist")
	return false, nil
}
func createTableSQL(tablename string) {
	exists, err := tableExists(tablename)

	if err != nil {
		log.Fatalf("Error checking if table exists: %v", err)
	}

	if !exists {
		var err error

		if tablename == "users" {
			_, err = Db.Exec(userTableCreation)
		} else if tablename == "books" {
			_, err = Db.Exec(booksTableCreation)
		} else if tablename == "feedback" {
			_, err = Db.Exec(feedbackTableCreation)
		}

		if err != nil {
			log.Fatalf("Error creating %s table: %v", tablename, err)
		} else {

			log.Printf("%s table created successfully", tablename)
		}
	} else {
		log.Printf("%s table already exists, skipping creation", tablename)
	}
}
