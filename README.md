# Task Manager — Full Stack Web App

A full-stack Task Management application built for the Aetheris AI Round 1 Technical Assessment.

**Tech stack:** React (Vite) + Node.js/Express + MongoDB (Mongoose) + JWT authentication.

## Features

- User registration, login, logout (JWT-based)
- Add, edit, delete tasks
- Mark tasks as completed / pending
- View pending and completed tasks
- Task fields: title, description, due date, priority (High/Medium/Low), status
- Search, filter by status/priority, and pagination (bonus)
- Responsive, mobile-friendly UI with loading indicators

## Project Structure

```
task-manager/
├── backend/          # Express API + MongoDB
│   ├── models/        # User.js, Task.js
│   ├── routes/         # auth.js, tasks.js
│   ├── middleware/      # auth.js (JWT verification)
│   └── server.js
└── frontend/          # React (Vite) app
    └── src/
        ├── api/         # axios instance
        ├── context/      # AuthContext
        ├── components/    # Navbar, TaskForm, TaskList, TaskItem, PrivateRoute
        └── pages/         # Login, Register, Dashboard
```

## Database Schema

**User**
| Field    | Type   | Notes                        |
|----------|--------|-------------------------------|
| name     | String | required                      |
| email    | String | required, unique, lowercase   |
| password | String | required, hashed with bcrypt, min 6 chars |

**Task**
| Field       | Type   | Notes                              |
|-------------|--------|-------------------------------------|
| user        | ObjectId | reference to User, required        |
| title       | String | required                            |
| description | String | optional                            |
| dueDate     | Date   | required                            |
| priority    | String | enum: High / Medium / Low (default Medium) |
| status      | String | enum: Pending / Completed (default Pending) |

## REST API

| Method | Endpoint          | Auth required | Description              |
|--------|-------------------|:---:|---------------------------|
| POST   | /api/register     | No  | Register a new user       |
| POST   | /api/login        | No  | Login and receive a JWT   |
| GET    | /api/tasks        | Yes | List tasks (supports `status`, `priority`, `search`, `page`, `limit` query params) |
| POST   | /api/tasks        | Yes | Create a task             |
| PUT    | /api/tasks/:id    | Yes | Update a task             |
| DELETE | /api/tasks/:id    | Yes | Delete a task             |

Send the JWT as `Authorization: Bearer <token>` on all `/api/tasks` routes.

## Local Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env: set MONGO_URI (MongoDB Atlas connection string) and a JWT_SECRET
npm run dev
```
Runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if your backend URL differs
npm run dev
```
Runs on `http://localhost:5173`.

## Deployment (free-tier options)

**Database — MongoDB Atlas**
1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user + password
3. Under Network Access, allow access from anywhere (0.0.0.0/0) for simplicity
4. Copy the connection string into `MONGO_URI`

**Backend — Render**
1. Push this repo to GitHub
2. On https://render.com → New → Web Service → connect your repo, set root directory to `backend`
3. Build command: `npm install` | Start command: `npm start`
4. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your deployed frontend URL)

**Frontend — Vercel**
1. On https://vercel.com → New Project → import your repo, set root directory to `frontend`
2. Framework preset: Vite
3. Add environment variable: `VITE_API_URL` = your deployed backend URL + `/api`
4. Deploy

Once both are live, update `CLIENT_URL` on Render (backend) to match your final Vercel URL so CORS works, and redeploy the backend.

## Notes

- Passwords are hashed with bcrypt before storage; plaintext passwords are never saved.
- All task routes are scoped to the logged-in user (`req.userId`), so users can only see/edit their own tasks.
- Input validation is enforced both client-side (required fields) and server-side (required fields, unique email, min 6-char password).
LIVE:https://task-manager-app-blond-mu.vercel.app
<img width="1918" height="862" alt="image" src="https://github.com/user-attachments/assets/e0a74391-d89d-4d9b-bd08-fbb48efb7119" />

- 
