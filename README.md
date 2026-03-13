# sql-database

A simple REST API for managing todos, built with Express and SQLite (via better-sqlite3).

## Setup

```bash
npm install
```

## Running

```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```

The server starts on `http://localhost:3333` by default. Override with the `PORT` environment variable.

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/todos` | List all todos |
| GET | `/todos/:id` | Get a todo by ID |
| POST | `/todos` | Create a todo (`{ "title": "..." }`) |
| PATCH | `/todos/:id` | Update a todo |
| DELETE | `/todos/:id` | Delete a todo |
