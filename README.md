# Task Manager API

REST API for task management with Node.js, Express, and MongoDB.

## Endpoints
- `POST /api/auth/register` / `login`
- `GET /api/tasks` — List (filter by status, priority)
- `POST /api/tasks` — Create
- `PUT /api/tasks/:id` — Update
- `DELETE /api/tasks/:id` — Delete

## Stack
- Node.js 16
- Express 4.17
- MongoDB / Mongoose 6
- JWT auth
- Jest + Supertest

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```
