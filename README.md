# Aldine & Co. — Luxury Online Bookstore

A full-stack, production-oriented online bookstore built to demonstrate professional backend
architecture, REST API design, relational database modeling, authentication, a real CMS, and
sandbox payments — suitable as a freelance portfolio project.

**Stack:** Node.js · Express.js · MySQL · Sequelize · React (Vite) · Tailwind CSS · Stripe (test mode) · JWT

---

## 1. Project Structure

```
bookstore/
├── backend/                 # REST API (Node.js + Express + MySQL/Sequelize)
│   ├── src/
│   │   ├── config/          # env, database, swagger config
│   │   ├── models/          # Sequelize models + associations
│   │   ├── migrations/      # SQL schema migrations (sequelize-cli)
│   │   ├── seeders/         # Realistic seed data
│   │   ├── controllers/     # Request handlers (thin, call services)
│   │   ├── services/        # Business logic
│   │   ├── routes/          # Express routers + Swagger JSDoc
│   │   ├── middleware/      # auth, RBAC, validation, security, uploads
│   │   ├── validators/      # express-validator rule sets
│   │   ├── utils/           # ApiError, ApiResponse, logger, tokens
│   │   ├── app.js           # Express app assembly
│   │   └── server.js        # Boot: DB connect + listen
│   ├── uploads/books/       # Uploaded book cover images
│   └── .env.example
├── frontend/                 # Public storefront + Admin CMS (React SPA)
│   └── src/
│       ├── api/              # Axios modules per resource
│       ├── context/          # Auth & Cart context
│       ├── components/       # layout, ui, books, admin
│       ├── pages/             # storefront pages + pages/admin CMS pages
│       └── routes/            # ProtectedRoute / AdminRoute guards
└── docker-compose.yml         # MySQL + backend for local/prod-like runs
```

> The public storefront and the Admin CMS live in **one React app**, separated by role-protected
> routes (`/admin/*`). This is a common, valid production pattern for small-to-mid projects; the
> two experiences are still fully separate at the component/route level, so splitting them into two
> Vite apps later is a matter of moving folders, not rewriting logic.

---

## 2. Prerequisites

- Node.js 18+
- MySQL 8.0+ (or use the included `docker-compose.yml`)
- A free [Stripe](https://dashboard.stripe.com/register) account (test mode) for payments

---

## 3. Database Setup

**Option A — Docker (recommended for a quick start):**
```bash
docker compose up -d mysql
```

**Option B — Local MySQL install:**
```sql
CREATE DATABASE bookstore_db;
CREATE USER 'bookstore_user'@'%' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON bookstore_db.* TO 'bookstore_user'@'%';
FLUSH PRIVILEGES;
```

A plain-SQL reference schema (mirroring the migrations exactly) is available at
`backend/database/schema.sql` if you want to review or import the structure directly instead of
running migrations.

---

## 4. Backend Setup

```bash
cd backend
cp .env.example .env
# edit .env: DB credentials, JWT secrets, Stripe test keys
npm install
npm run migrate     # creates all tables
npm run seed        # inserts categories, 24 real books, a demo admin/user/order
npm run dev          # starts on http://localhost:5000
```

- API base URL: `http://localhost:5000/api/v1`
- Swagger docs: `http://localhost:5000/api-docs`
- Seeded admin login: the email/password set in `.env` as `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`
  (defaults to `admin@bookstore.com` / `ChangeMe123!` — **change this immediately in any real deployment**)
- Seeded customer login: `jane.doe@example.com` / `Password123!`

Generate strong JWT secrets before running in anything beyond local development:
```bash
openssl rand -hex 64
```

### Useful backend scripts
| Command | Purpose |
|---|---|
| `npm run dev` | Start with nodemon (auto-reload) |
| `npm run migrate` | Apply pending migrations |
| `npm run migrate:undo` | Roll back the last migration |
| `npm run seed` | Run all seeders |
| `npm run db:reset` | Drop, re-migrate, and re-seed everything |

---

## 5. Frontend Setup

```bash
cd frontend
cp .env.example .env
# edit .env: VITE_API_BASE_URL, VITE_STRIPE_PUBLISHABLE_KEY
npm install
npm run dev          # starts on http://localhost:5173
```

- Storefront: `http://localhost:5173/`
- Admin CMS: `http://localhost:5173/admin/login`

---

## 6. Payments (Stripe Sandbox)

1. Create a Stripe account → Dashboard → Developers → API keys (use the **test mode** keys).
2. Put `sk_test_...` in `backend/.env` (`STRIPE_SECRET_KEY`) and `pk_test_...` in
   `frontend/.env` (`VITE_STRIPE_PUBLISHABLE_KEY`).
3. For webhooks locally, use the Stripe CLI:
   ```bash
   stripe listen --forward-to localhost:5000/api/v1/payments/webhook
   ```
   Copy the printed `whsec_...` into `STRIPE_WEBHOOK_SECRET`.
4. Test card: `4242 4242 4242 4242`, any future expiry, any CVC, any postal code.

**Going live later requires no code changes** — only swap the two Stripe keys in `.env` for
live-mode keys and point the webhook at your production URL.

---

## 7. API Documentation

Full interactive Swagger UI (all endpoints, request/response schemas, try-it-out) is served at:
```
http://localhost:5000/api-docs
```
The raw OpenAPI JSON is available at `/api-docs.json` if you want to import it into Postman/Insomnia.

---

## 8. Security Measures Implemented

- Password hashing with bcrypt (configurable salt rounds)
- JWT access tokens (short-lived) + httpOnly, rotated refresh tokens (revocable, stored in DB)
- Role-based access control (customer vs admin, plus super_admin)
- Input validation on every write endpoint (express-validator)
- SQL injection protection via Sequelize parameterized queries (no raw string concatenation)
- XSS mitigation via input sanitization middleware
- HTTP Parameter Pollution protection (hpp)
- Helmet.js security headers
- CORS locked to configured frontend/admin origins with credentials
- Rate limiting (global + stricter limiter on auth endpoints)
- Strict file upload validation (MIME + extension allow-list, size limit, random filenames)
- All secrets loaded from environment variables — nothing sensitive is hardcoded

---

## 9. Deployment

### Backend
- Any Node host (Railway, Render, a VPS, etc.) or the provided `backend/Dockerfile`.
- Set all `.env` variables in your host's environment/secrets manager — **never commit `.env`**.
- Run `npm run migrate && npm run seed` (seed only once, on first deploy) as a release step.
- Put the backend behind HTTPS (via the platform or an Nginx/Caddy reverse proxy) so `secure`
  cookies and HSTS (via Helmet) work as intended.

### Frontend
- `npm run build` produces a static `dist/` folder — deploy to Vercel, Netlify, Cloudflare
  Pages, or any static host / Nginx.
- Set `VITE_API_BASE_URL` to your deployed backend's public URL before building.

### Full stack via Docker
```bash
docker compose up -d --build
```
(Add a frontend service/Dockerfile the same way once you've chosen a static host, or serve
`frontend/dist` via Nginx in its own container.)

---

## 10. Backend Architecture — How It Fits Together

```
Request → Route → Middleware (auth/RBAC/validation) → Controller → Service → Model (Sequelize) → MySQL
                                                              ↓
                                                        ApiResponse / ApiError → JSON response
```

- **Routes** only wire URLs to controllers and declare middleware/validation — no logic.
- **Controllers** are thin: parse the request, call a service, wrap the result in `ApiResponse`.
- **Services** hold all business rules (stock checks, order transactions, token rotation, Stripe
  calls) and are framework-agnostic — they could be reused by a CLI script or a queue worker.
- **Models** are pure Sequelize definitions; associations are centralized in `models/index.js`.
- **Middleware** is composable: `authenticate` verifies the JWT, `requireAdmin`/`requireUser`
  enforce RBAC, `validate` turns express-validator errors into a single 400, `upload` enforces
  file rules, `xssSanitizer` cleans input, `errorHandler` normalizes every thrown error into one
  consistent JSON shape.
- **Errors** are never thrown as raw strings — always as `ApiError` (or normalized into one by the
  global error handler), so every failure path returns the same `{ success, message, details }`
  envelope the frontend already knows how to handle.

---

## 11. License

MIT — built as a learning / portfolio reference project.
