# 30 Percent Code - Plasma Connect (Core Subset)

This repository contains an extracted subset of the original **plasma-connect-web** codebase.

Included scope (about 30% of core source code):
- Backend auth flow (`register`, `login`, `me`, password reset)
- User request flow (search donors, create/view requests)
- Notification APIs and socket setup
- Sequelize models, migrations, middleware, and utilities required by this subset

Excluded scope:
- Admin, donor, hospital, and blood bank dashboards/controllers/routes
- Full frontend application
- `node_modules` and build artifacts

## Run

```bash
cd backend
npm install
npm run dev
```

## API Base

- `http://localhost:8000/api`
- `http://localhost:8000/api/v1`
