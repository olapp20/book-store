package config

import "os"

type AppConfig struct {
	FrontendURL   string
	BackendPort   string
	SessionSecret string
}

func LoadConfig() *AppConfig {
	return &AppConfig{
		FrontendURL:   os.Getenv("FRONTEND_URL"),
		BackendPort:   os.Getenv("BACKEND_PORT"),
		SessionSecret: os.Getenv("SESSION_SECRET"),
	}
}
