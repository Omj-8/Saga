package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"time"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

type HealthResponse struct {
	Status    string    `json:"status"`
	Timestamp time.Time `json:"timestamp"`
	Message   string    `json:"message"`
}

func healthHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	
	response := HealthResponse{
		Status:    "ok",
		Timestamp: time.Now(),
		Message:   "Saga Backend is running!",
	}
	
	json.NewEncoder(w).Encode(response)
}

func apiHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	
	response := map[string]interface{}{
		"message": "Welcome to Saga API",
		"version": "1.0.0",
	}
	
	json.NewEncoder(w).Encode(response)
}

func main() {
	r := mux.NewRouter()
	
	// API routes
	r.HandleFunc("/health", healthHandler).Methods("GET")
	r.HandleFunc("/api", apiHandler).Methods("GET")
	
	// CORS setup
	c := cors.New(cors.Options{
		AllowedOrigins: []string{"http://localhost:3000"},
		AllowedMethods: []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders: []string{"*"},
	})
	
	handler := c.Handler(r)
	
	fmt.Println("🚀 Saga Backend running on :8080")
	fmt.Println("📊 Health check: http://localhost:8080/health")
	fmt.Println("🔗 API endpoint: http://localhost:8080/api")
	
	log.Fatal(http.ListenAndServe(":8080", handler))
}