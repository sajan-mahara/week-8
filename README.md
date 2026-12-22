# TaskFlow — Personal Task Manager

A MERN task manager with account registration, cookie-based JWT authentication, and per-user task CRUD.

## Requirements
- Node.js 20+ (LTS recommended)
- MongoDB local service or MongoDB Atlas
- npm

## Run locally
1. Open `backend`, run `npm install`, copy `.env.example` to `.env`, and set `MONGODB_URI` and a long random `JWT_SECRET`.
2. Run `npm run dev` in `backend` (API: http://localhost:5000).
3. Open another terminal in `frontend`, run `npm install`, copy `.env.example` to `.env`, then `npm run dev` (Vite: http://localhost:5173).
4. Register a new account and create tasks.

For local development, frontend and backend use localhost with credentialed CORS. For production, set `FRONTEND_URL` and `CLIENT_URL` to the deployed frontend origin, enable HTTPS, and use `SameSite=None; Secure` for cross-site cookies. Never commit `.env`.

## API
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

All task routes require a valid HttpOnly JWT cookie. A user can only access their own tasks.
