# Event Booking API

A RESTful Event Booking API built with **Node.js**, **Express**, **TypeScript**, **Prisma ORM (MongoDB)**, and **Zod**.

## Tech Stack

- **Runtime & Framework:** Node.js, Express
- **Language:** TypeScript (`tsx` for local development)
- **Database & ORM:** MongoDB Atlas + Prisma ORM (`@prisma/client`)
- **Validation:** Zod

> [!NOTE]
> Booking transactions (`prisma.$transaction`) require a MongoDB replica set, which is enabled by default on MongoDB Atlas. If running MongoDB locally, ensure it is initialized as a replica set.

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your MongoDB Atlas connection string:
   ```bash
   cp .env.example .env
   ```
   ```env
   PORT=4000
   DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/event_booking?retryWrites=true&w=majority"
   ```

3. **Generate Prisma Client and push the schema to MongoDB:**
   ```bash
   npm run prisma:generate
   npm run prisma:push
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build and run for production:**
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

All responses use a consistent JSON envelope:
- **Success:** `{ "success": true, "data": ... }`
- **Error:** `{ "success": false, "error": "...", "details": ... }`

### `GET /health`
Health check endpoint.
- **200 OK:** `{ "success": true, "data": { "status": "ok" } }`

### `POST /api/events`
Create a new event.
- **Body:**
  ```json
  {
    "title": "Node.js & MongoDB Workshop",
    "date": "2027-06-15T18:00:00.000Z",
    "totalSeats": 50
  }
  ```
- **Responses:**
  - `201 Created` — Event created.
  - `400 Bad Request` — Validation error (empty title, past/invalid date, `totalSeats < 1`, or invalid JSON).

### `GET /api/events`
List all events ordered by `date` ascending, including `bookedSeats` and `availableSeats`.
- **Responses:**
  - `200 OK` — Array of events with seat counts.

### `POST /api/events/:id/book`
Book one seat for an event.
- **Body:**
  ```json
  {
    "name": "Alice Johnson",
    "email": "alice@example.com"
  }
  ```
- **Responses:**
  - `201 Created` — Booking confirmed.
  - `400 Bad Request` — Invalid MongoDB ObjectId or invalid `name`/`email`.
  - `404 Not Found` — Event does not exist.
  - `409 Conflict` — Duplicate booking for the same email on this event, or all seats are full.

## Manual Testing

Use [requests.http](requests.http) with the VS Code REST Client extension (or similar) to test all endpoints locally.
