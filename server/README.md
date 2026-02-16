# VibeBot API Server

Express + Prisma + PostgreSQL backend. Handles auth (JWT), user profile/history, and proxies Google Gemini API so the key stays server-side.

## Setup

1. **Install dependencies:** `npm install`
2. **Environment:** Copy `.env.example` to `.env` and set:
   - `DATABASE_URL` – PostgreSQL connection string
   - `JWT_SECRET` – Secret for signing JWTs
   - `GOOGLE_API_KEY` – Google Gemini API key
   - `PORT` – Optional; default 4000
3. **Database:** Apply the schema to PostgreSQL:
   - **First time or clean DB:** `npx prisma migrate dev --name init` (creates and applies migrations).
   - **Existing DB with drift** (e.g. "table User does not exist" or "Drift detected"): run `npx prisma db push` to sync the schema without migration history, or run `npx prisma migrate reset` to drop and recreate the DB, then `npx prisma migrate dev --name init`.
4. **Run:** `npm run dev` (uses `tsx watch`)

## Endpoints

- `POST /auth/signup` – Register (email, password, username, techStack, …)
- `POST /auth/login` – Login (email, password)
- `GET /user/profile` – Get profile + stats (auth)
- `PUT /user/profile` – Update profile (auth)
- `GET /user/history` – Get project history (auth)
- `POST /user/history` – Save completed project and update stats (auth)
- `POST /api/generate` – Generate project (auth)
- `POST /api/generate-job` – Generate job challenge (auth)
- `POST /api/review` – Code review (auth)
- `POST /api/learning-advice` – Learning path (auth)
- `POST /api/weekly-insights` – Weekly insights (auth)

All `/user/*` and `/api/*` routes require `Authorization: Bearer <token>`.
