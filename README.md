# 30 Percent Code - Plasma Connect (Frontend + Backend Mix)

This repository contains a mixed subset of the original `plasma-connect-web` project.

Included scope:
- Backend core: auth APIs, notification APIs, socket auth, middleware, base models
- Frontend core: auth context, login/register pages, protected dashboard shell, API client

Code size target:
- Approximate subset size is around 30% of the original source (excluding `node_modules` and build outputs)
- Current split is intentionally mixed across both backend and frontend

Excluded scope:
- Full role-specific dashboards and advanced request-management modules
- Dependency folders and generated artifacts

## Run (Linux/macOS/Windows)

1. Start backend

```bash
cd backend
npm install
npm run dev
```

2. Start frontend in a new terminal

```bash
cd frontend
npm install
npm start
```

3. Open `http://localhost:3000`

4. Backend now runs with SQLite by default (`backend/plasma-connect.sqlite`), so no DB setup is required.
If you want MySQL instead, set `DB_DIALECT=mysql` and provide MySQL credentials in `backend/.env`.

## Auth roles available

- `ADMIN`
- `USER`
- `DONOR`

Use the register page (`/register`) to create users for these roles, then login from `/login`.

## Role portals and flows

- Admin login: `/admin/login`
- User login: `/user/login`
- Donor login: `/donor/login`
- Role selector page: `/login`

Dashboards:
- Admin dashboard (`/admin/dashboard`): view all requests
- User dashboard (`/user/dashboard`): select donor and send request
- Donor dashboard (`/donor/dashboard`): accept or reject requests

Default seeded admin (when `ADMIN_SEED_ENABLED=true`):
- Email: `admin@example.com`
- Password: `AdminPassword123`

## Windows compatibility notes

- `npm run dev` and `npm start` are cross-platform and work in Windows PowerShell/CMD.
- Backend CORS is aligned to frontend default: `CLIENT_ORIGIN=http://localhost:3000` in `backend/.env`.
