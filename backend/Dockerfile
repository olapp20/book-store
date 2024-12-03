FROM golang:1.23.0-alpine AS builder

WORKDIR /app

ENV CGO_ENABLED=1
ENV CGO_CFLAGS="-D_LARGEFILE64_SOURCE"


RUN apk add --no-cache gcc musl-dev

# Copy and download dependency using go mod.
COPY go.mod go.sum ./
RUN go mod download

# Copy the code into the container.
COPY . .

# Set necessary environmet variables needed for our image and build the API server.
RUN go build -ldflags="-s -w -extldflags "-static"" -o apiserver .

# Use alpine as the base image instead of scratch to include required runtime libraries
FROM alpine:latest

WORKDIR /app

RUN apk add --no-cache netcat-openbsd

# Copy binary and config files from /build to root folder of alpine container.
COPY --from=builder ["/app/apiserver", "/apiserver"]

# Set the environment variable for the backend port
ENV BACKEND_PORT=${BACKEND_PORT} 
EXPOSE ${BACKEND_PORT}
ENV POSTGRES_PORT=${POSTGRES_PORT}
ENV POSTGRES_HOST=${POSTGRES_HOST}

# Update healthcheck to use POSTGRES_HOST instead of localhost
HEALTHCHECK CMD nc -z ${POSTGRES_HOST} ${POSTGRES_PORT} || exit 1

# Command to run when starting the container.
ENTRYPOINT ["/apiserver"]