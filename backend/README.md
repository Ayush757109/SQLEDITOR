# CipherSQLStudio — Backend

Node.js + Express API server with **Neon DB** (serverless PostgreSQL) sandbox and MongoDB persistence.

## Setup

```bash
npm install
cp .env.example .env
# Fill in DATABASE_URL from Neon dashboard, MongoDB URI, JWT secret, Anthropic key

# Seed the Neon DB sandbox tables
npm run db:setup

# Start dev server
npm run dev
```

## Getting your Neon DATABASE_URL

1. Go to [https://console.neon.tech](https://console.neon.tech)
2. Create a new project (or use existing)
3. Go to **Connection Details** → copy the connection string
4. It looks like: `postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require`
5. Paste it as `DATABASE_URL` in your `.env`

## API Endpoints

| Method | Path                    | Auth     | Description                       |
|--------|-------------------------|----------|-----------------------------------|
| POST   | /api/auth/register      | None     | Create new account                |
| POST   | /api/auth/login         | None     | Login, get JWT                    |
| GET    | /api/auth/me            | Required | Get current user                  |
| GET    | /api/assignments        | None     | List all active assignments       |
| GET    | /api/assignments/:id    | None     | Get assignment + table schemas    |
| POST   | /api/queries/execute    | Optional | Execute SQL query on Neon sandbox |
| POST   | /api/hints              | Optional | Get LLM hint for assignment       |
| GET    | /api/attempts           | Required | Get user's query history          |

## Security

- SQL sanitizer blocks all non-SELECT statements
- Forbidden keywords: DROP, DELETE, INSERT, UPDATE, TRUNCATE, ALTER, etc.
- Neon connection uses SSL (`sslmode=require`) by default
- Rate limiting: 30 queries/min, 5 hints/min, 10 auth attempts/15min
- JWT authentication with bcrypt password hashing
- Helmet.js security headers

## Why Neon DB?

Neon is a serverless PostgreSQL provider — no local Postgres install needed.
It uses `@neondatabase/serverless` which is API-compatible with `pg`,
so all `pool.query()` calls work unchanged. SSL is enforced automatically.
