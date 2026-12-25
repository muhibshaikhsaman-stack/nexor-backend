# NEXORA Backend API

Node.js + Express + MongoDB Atlas backend for the **NEXORA All-in-One Digital Productivity Platform**.

## Features
- Secure user registration & login (`bcryptjs` password hashing + `JWT` authentication)
- Per-user MongoDB `Workspace` persistence for:
  - `tasks` (To-do & Kanban)
  - `notes` (Notes manager)
  - `study` (Pomodoro sessions, subjects, goals, notes)
  - `projects` (Freelancer hub)
  - `finance` (PKR transactions, budget, savings goal)
  - `resume` (CV & Resume builder data)
  - `activities` (Recent activity feed)
- Profile viewing & updating (`GET /api/auth/me`, `PUT /api/auth/profile`)

## Local Setup
```bash
npm install
npm start
```

Server runs on `http://localhost:5000`.
