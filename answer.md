# Answers — Event Booking API

1. **MongoDB Setup & Placeholder (`DATABASE_URL`)**
   Use MongoDB Atlas placeholder format in `.env.example` with database name `event_booking`:
   `DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/event_booking?retryWrites=true&w=majority"`

2. **Default Server Port (`PORT`)**
   `4000`

3. **Package Manager & Dev Runner**
   `npm` and `tsx` (`tsx watch src/index.ts`).

4. **Prisma & Zod Version Preference**
   Prisma `^6.x` and Zod `^3.x`.

5. **Folder & File Structure**
   Minimal layered structure:
   `src/routes/`, `src/controllers/`, `src/schemas/`, `src/lib/prisma.ts`, and `src/middleware/` (for global error handler).

6. **Response & Error JSON Format**
   Wrapped envelope format:
   - Success: `{ success: true, data: ... }`
   - Error: `{ success: false, error: "message", details?: ... }`

7. **Event Date Validation & Listing Rules**
   - `POST /api/events`: Accept any valid date string coerced via `z.coerce.date()` (ISO-8601 works cleanly). Reject past dates (`date < new Date()`).
   - `GET /api/events`: Return all events (including past ones) ordered by `date` ascending, with `bookedSeats` and `availableSeats`.

8. **Booking Validation & Concurrency**
   - Yes, normalize `email` by trimming and converting to lowercase before uniqueness checks and saving.
   - Use a standard Prisma `$transaction` (since we target MongoDB Atlas) plus catch `P2002` unique constraint errors and return `409 Conflict`.

9. **Middleware & Health Check**
   Include `cors`, `GET /health`, and a centralized error handler middleware. Skip `morgan` to keep dependencies minimal.

10. **Optional Extras**
    - Seed script (`prisma/seed.ts`): No
    - `.http` file (`requests.http`) for manual testing: Yes (very lightweight and helpful)
    - Integration/unit tests: No (keep it clean and fast for this submission)