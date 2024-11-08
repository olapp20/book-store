package database

import (
	"database/sql"
	"fmt"
	"log"
)

var db *sql.DB

/*
createTables kaoks ideaalis lõpuks ära.

Plaan on genereerida tabeli tegemise string vastavalt sellele mis "models" failides on.
Seega saaks lihtsalt muuta models faili sisu, ning uue sisuga tabeleid genereerida. Ilma, et mingeid stringe
peaks muutma.
*/
func createTables() {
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
func createUsersTableSQL() {
	createTableSQL("users")
}
func createBooksTableSQL() {
	createTableSQL("books")
}
func createFeedbackTableSQL() {
	createTableSQL("feedback")
}

func tableExists(tablename string) (bool, error) {
	// Check if tables already exist
	var exists bool
	query := fmt.Sprintf("SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = $1)", tablename)
	err := db.QueryRow(query, tablename).Scan(&exists)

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
		// Create users table if it does not exist
		table := fmt.Sprintf(`CREATE TABLE IF NOT EXISTS %s (
			id SERIAL PRIMARY KEY,
			username VARCHAR(100) UNIQUE NOT NULL,
			password_hash TEXT NOT NULL
		);`, tablename)

		// Execute the SQL statement to create the table
		_, err := db.Exec(table)
		if err != nil {
			log.Fatalf("Error creating users table: %v", err)
		} else {
			log.Println("%s table created successfully", tablename)
		}
	} else {
		log.Println("%s table already exists, skipping creation", tablename)
	}
}
