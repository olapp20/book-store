package routers

import (
	"backend/controllers"
	"backend/utils"
	"encoding/json"
	"net/http"
)

func SetupRoutes() {

	// Define routes
	http.HandleFunc("/register", controllers.RegisterUser)
	http.HandleFunc("/login", controllers.LoginUser)
	http.HandleFunc("/addBook", controllers.AddBook)
	http.HandleFunc("/getBooks", controllers.GetBooks)
	http.HandleFunc("/getBooksByTag", controllers.GetBooksByTag)
	http.HandleFunc("/addFeedback", controllers.AddFeedback)
	http.HandleFunc("/getFeedback", controllers.GetFeedback)

	// Add default route with CORS headers
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		// Set CORS headers
		utils.SetCustomCORSHeaders(w, "http://localhost:3000", "GET", "Content-Type")

		// Prepare and send JSON response
		response := map[string]string{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(response)
	})

}
