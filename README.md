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

## Run

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm start
```
