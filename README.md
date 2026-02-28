# CipherSQLStudio

A browser-based SQL learning platform where students practice SQL queries against pre-configured assignments with real-time execution and intelligent hints.

## Project Structure

```
ciphersqlstudio/
├── backend/          # Node.js + Express API server
├── frontend/         # React + SCSS frontend
└── README.md
```

## Technology Stack

| Layer        | Technology              |
|--------------|-------------------------|
| Frontend     | React.js + Vanilla SCSS |
| Backend      | Node.js + Express.js    |
| SQL Sandbox  | Neon DB (serverless PostgreSQL) |
| Persistence  | MongoDB (Atlas)         |
| Code Editor  | Monaco Editor           |
| LLM Hints    | Claude (Anthropic API)  |

## Quick Start

### 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

```bash
# Backend
cp .env.example .env
# Fill in your DB credentials and API keys

# Frontend
cp .env.example .env
# Fill in your API base URL
```

### 3. Database Setup

```bash
# Neon DB: get DATABASE_URL from https://console.neon.tech
# Paste it in backend/.env, then run:
cd backend
npm run db:setup

# MongoDB: Atlas connection string in .env is sufficient
```

### 4. Run

```bash
# Backend (port 5000)
cd backend && npm run dev

# Frontend (port 3000)
cd frontend && npm start
```

## Data Flow

```
User types SQL → clicks "Execute"
  → React calls POST /api/queries/execute
    → Express middleware validates & sanitizes SQL
      → pg client runs query on PostgreSQL sandbox
        → Results returned as JSON
          → React state updates
            → Results panel re-renders

User clicks "Get Hint"
  → React calls POST /api/hints
    → Express builds engineered prompt
      → Anthropic Claude API called
        → Hint text streamed back
          → HintPanel displays guidance
```

## Features

- Assignment listing with difficulty levels
- Monaco Editor for SQL writing
- Real-time query execution against PostgreSQL
- Sample data viewer per assignment
- AI hints (guidance only, never solutions)
- User authentication (JWT)
- Query attempt history (MongoDB)
- Mobile-first responsive design (320px → 1280px+)
