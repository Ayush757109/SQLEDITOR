CipherSQLStudio

CipherSQLStudio is a browser-based SQL learning platform that allows students to practice SQL queries against structured assignments using a real PostgreSQL sandbox. It provides real-time query execution, intelligent AI-powered hints, and progress tracking.

Overview

CipherSQLStudio helps learners:

Practice SQL in a safe sandbox environment

Execute queries in real time

Receive AI-generated hints (not solutions)

Track query attempts and progress

Work with realistic relational datasets

Project Structure
ciphersqlstudio/
├── backend/          # Node.js + Express API
├── frontend/         # React + SCSS client
└── README.md
Technology Stack
Layer	Technology
Frontend	React.js + SCSS
Backend	Node.js + Express.js
SQL Sandbox	Neon (Serverless PostgreSQL)
Persistence	MongoDB Atlas
Code Editor	Monaco Editor
AI Hints	Anthropic Claude API
Auth	JWT
Architecture & Data Flow
SQL Execution Flow
User writes SQL → Clicks Execute  
  → POST /api/queries/execute  
    → Backend validates & sanitizes input  
      → PostgreSQL (Neon) executes query  
        → JSON response returned  
          → React updates Results Panel
AI Hint Flow
User clicks "Get Hint"  
  → POST /api/hints  
    → Backend constructs prompt  
      → Claude API processes request  
        → Hint streamed back  
          → Hint panel displays guidance
Features

Structured SQL assignments (Easy → Hard)

Monaco Editor integration

Live query execution against PostgreSQL

Assignment-based sample datasets

AI-powered hints (guidance only, never direct answers)

JWT-based authentication

Query attempt history stored in MongoDB

Mobile-first responsive design (320px → 1280px+)

Secure environment variable handling

Local Development Setup
1. Clone Repository
git clone <your-repo-url>
cd ciphersqlstudio
2. Install Dependencies
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
3. Configure Environment Variables
Backend
cp .env.example .env

Update .env with:

DATABASE_URL (Neon)

MONGODB_URI (Atlas)

ANTHROPIC_API_KEY

JWT_SECRET

Frontend
cp .env.example .env

Add:

REACT_APP_API_BASE_URL=http://localhost:5000

4. Database Setup

Get your Neon PostgreSQL connection string from:
https://console.neon.tech

Then:

cd backend
npm run db:setup

MongoDB Atlas requires only the connection string in .env.

5. Run the Application
# Backend (http://localhost:5000)
cd backend
npm run dev

# Frontend (http://localhost:3000)
cd frontend
npm start
Security Notes

.env files are excluded via .gitignore

SQL queries are validated and sanitized server-side

Hints never return full answers

JWT-based authentication protects user routes

Future Improvements

Instructor dashboard

Leaderboard system

Query performance insights

Timed challenges

Deployment to Vercel + Railway/Render

Docker support
