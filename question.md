# Clarifying Questions — Event Booking API

Please fill in your answers in `answer.md` before we begin implementation.

1. **MongoDB Setup & Placeholder (`DATABASE_URL`)**
   Are you using MongoDB Atlas or a local MongoDB instance (note: Prisma transactions require a replica set)? What database name or placeholder format would you like in `.env.example`?

2. **Default Server Port (`PORT`)**
   What default `PORT` should the application and `.env.example` use (e.g., `3000`, `4000`, `5000`)?

3. **Package Manager & Dev Runner**
   Which package manager (`npm`, `pnpm`, `yarn`) and TypeScript dev runner (`tsx`, `ts-node-dev`, `nodemon + ts-node`) do you prefer?

4. **Prisma & Zod Version Preference**
   Do you have a preferred Prisma version (e.g., Prisma `^5.x` or `^6.x`, both of which have stable MongoDB support) or Zod version (`^3.x` or `^4.x`)?

5. **Folder & File Structure**
   Do you prefer a layered structure (`src/routes/`, `src/controllers/`, `src/schemas/`, `src/lib/prisma.ts`, `src/middleware/`) or a minimal/flat structure (`src/routes/`, `src/validators/`, `src/db.ts`)?

6. **Response & Error JSON Format**
   Should endpoints return raw resources/arrays (e.g., `[{ ... }]` or `{ id, title, ... }`) or a wrapped envelope (e.g., `{ success: true, data: ... }` and `{ error: "message", details?: ... }`)?

7. **Event Date Validation & Listing Rules**
   - For `POST /api/events`, should `date` accept ISO-8601 strings only, and should past dates be rejected or allowed?
   - For `GET /api/events`, should it return all events (including past ones) ordered by `date` ascending?

8. **Booking Validation & Concurrency**
   - Should `email` in `POST /api/events/:id/book` be normalized (trimmed and lowercased) before checking uniqueness and saving?
   - Should seat availability checks during booking use a Prisma `$transaction` (requires MongoDB Atlas or a local replica set) or a standard count check + unique constraint error handling?

9. **Middleware & Health Check**
   Do you want CORS (`cors`), request logging (`morgan`), or a `GET /health` endpoint included?

10. **Optional Extras**
    Would you like any of the following included:
    - A seed script (`prisma/seed.ts`)
    - A Postman / `.http` request collection for manual testing
    - Basic integration/unit tests (e.g., `vitest` + `supertest`)
