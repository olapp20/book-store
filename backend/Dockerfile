FROM golang:1.23.0-alpine AS builder

# Move to working directory (/build).
WORKDIR /build

ENV CGO_ENABLED=1
ENV CGO_CFLAGS="-D_LARGEFILE64_SOURCE"
RUN apk add --no-cache \
    # Important: required for go-sqlite3
    gcc \
    # Required for Alpine
    musl-dev

# Copy and download dependency using go mod.
COPY go.mod go.sum ./
RUN go mod download

# Copy the code into the container.
COPY . .


# Set necessary environmet variables needed for our image and build the API server.
RUN go build -ldflags="-s -w -extldflags "-static"" -o apiserver .

FROM scratch

# Copy binary and config files from /build to root folder of scratch container.
COPY --from=builder ["/build/apiserver", "/apiserver"]
#COPY migrations /migrations

ARG PORT
ENV PORT=${PORT}

# Command to run when starting the container.
ENTRYPOINT ["/apiserver"]