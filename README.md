# 🏠 Uptown Lead Management System

A full-stack lead management CRM for real estate teams, built with React, Node.js, Express, MongoDB, Redis, and Docker.

[📷 View Screenshots](#-app-screenshots)

## 🚀 Overview

This application helps real estate teams capture, track, and convert leads through an authenticated workflow.
The system includes:
- secure admin and agent login
- lead capture and lifecycle tracking
- notes, activity timeline, and follow-up scheduling
- source/status analytics and dashboard summaries
- admin user management and role-based access control

## Setup

### Option 1 — Docker (Recommended)

**Prerequisites:** Docker and Docker Compose installed.

```bash
git clone <repo-url>
cd <project-dir>
docker-compose up --build
```

The frontend will be available at `http://localhost:3000` and the backend API at `http://localhost:5000/api/v1`.

Create the first admin user after startup:

```bash
docker exec crm-backend npm run seed
```

Seed dummy leads inside the backend container:

```bash
docker exec crm-backend npm run seed:dummy-leads
```

You can override the seeded admin account with environment variables:

```bash
SEED_ADMIN_NAME="Admin User"
SEED_ADMIN_EMAIL="admin@crm.local"
SEED_ADMIN_PASSWORD="Admin@1234!"
```

### Option 2 — Local development

**Prerequisites:** Node.js 18+, MongoDB 6+, and optionally Redis running locally.

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm start
```

The frontend proxy is configured to forward API calls to `http://localhost:5000`.

### Optional: seed admin locally

```bash
cd backend
npm run seed
```

---

## 🌱 Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/crm
CORS_ORIGIN=http://localhost:3000
REDIS_URL=redis://localhost:6379
JWT_SECRET=change-this-to-a-long-random-secret-in-production
JWT_EXPIRES_IN=7d
ADMIN_SECRET=admin-setup-secret
```

> When using Docker Compose, these values are already provided in `docker-compose.yml`.

---

## Core Features

- **User authentication** — admin/agent login with JWT
- **Bootstrap admin flow** — create the first admin account safely
- **Dashboard analytics** — totals, status/source charts, conversion rate, follow-ups
- **Lead management** — create, search, filter, sort, paginate, edit, delete
- **Lead detail** — notes, activities, status updates, follow-up date
- **Lead export** — CSV-ready lead export endpoint
- **Admin user management** — create, update, reset password, deactivate, delete users
- **Redis caching** — dashboard and user active status caching
- **Containerized** — backend, frontend, MongoDB, and Redis services in Docker Compose

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios, Recharts |
| Backend | Node.js, Express, Mongoose, Winston |
| Database | MongoDB 6 |
| Cache | Redis 7 |
| Validation | express-validator |
| Containerization | Docker, Docker Compose |

---

## 🏗️ Architecture

### Layered design

- **Controllers** handle request validation and HTTP responses
- **Services** implement business logic and orchestration
- **Repositories** execute Mongoose queries and data access

This structure keeps business rules separate from transport and database code.

### API design

The backend exposes a versioned REST API at `/api/v1`.
- Public auth routes are available under `/api/v1/auth`
- Authenticated routes require a valid JWT
- `/api/v1/leads/:id/notes` is a dedicated endpoint for note appends
- `/api/v1/leads/export` is placed before `/:id` to avoid route conflicts

### Database design

The lead schema stores all lead fields plus embedded `notes` and `activities`.
- Notes are embedded because they are always shown with a lead
- Activities track lifecycle events and support the lead timeline
- Compound indexes support search, filter, and sort patterns

---

## ⚖️ Assumptions & Trade-offs

### Assumptions

- The app is designed for internal teams or demos rather than public production use
- Agent ownership is stored as a text field instead of a full user reference
- Authentication is handled with JWTs stored in `localStorage`
- Search is query-based rather than full-text search

### Trade-offs

- Embedding notes and activities simplifies queries but increases document size
- JWT in `localStorage` is easier to implement but less secure than an `httpOnly` cookie flow
- React Context is used instead of Redux for simpler state management
- The app does not yet include automated tests or a CI/CD pipeline

---

## 🧩 User flow

1. Open the app at `http://localhost:3000`
2. Log in as admin or agent
3. View dashboard metrics and follow-up summaries
4. Create and edit leads in the leads list
5. Open a lead to add notes, update status, and schedule follow-up
6. Admins can manage users from the Users page

---

## 🔌 API Endpoints

### Auth  `Base: /api/v1/auth`

| Method | Path | Description |
|---|---|---|
| `POST` | `/bootstrap` | Create the first admin account (one-time setup) |
| `POST` | `/login` | Login and receive JWT + user payload |
| `GET`  | `/me` | Get current authenticated user |
| `PUT`  | `/change-password` | Change current user password |

### Leads  `Base: /api/v1/leads`

| Method | Path | Description |
|---|---|---|
| `GET` | `/` | List leads (search, filter, sort, paginate) |
| `POST` | `/` | Create lead |
| `GET` | `/:id` | Get lead by ID |
| `PUT` | `/:id` | Update lead |
| `DELETE` | `/:id` | Delete lead (admin only) |
| `POST` | `/:id/notes` | Add note to lead |
| `GET` | `/export` | Export leads matching filters |

**Query Parameters for `GET /`:**
- `search` — name/phone/email
- `source` — Facebook, Google, Referral, Walk-in, Website, Other
- `status` — New, Contacted, Site Visit, Closed
- `sortBy` — createdAt, budget, name
- `sortOrder` — asc, desc
- `page` — page number (default 1)
- `limit` — results per page (default 10)

### Dashboard  `Base: /api/v1/dashboard`

| Method | Path | Description |
|---|---|---|
| `GET` | `/stats` | Aggregated dashboard metrics and chart data |

### Users  `Base: /api/v1/users`

| Method | Path | Description |
|---|---|---|
| `GET` | `/directory` | Agent directory for dropdowns |
| `GET` | `/` | List users (admin only) |
| `POST` | `/` | Create user (admin only) |
| `PUT` | `/:id` | Update user (admin only) |
| `POST` | `/:id/reset-password` | Reset user password (admin only) |
| `DELETE` | `/:id` | Delete user (admin only) |

### Health

| Method | Path |
|---|---|
| `GET` | `/health` |

---

## 🌱 Future scope

- Refresh tokens and secure cookie authentication
- Automated tests with Jest, Supertest, and React Testing Library
- Bulk lead import/export (CSV/Excel)
- Email/SMS notifications for status changes and follow-ups
- Real-time collaboration via WebSockets
- Full-text search with MongoDB Atlas Search or Elasticsearch
- CI/CD pipeline for container builds and deployments

---

## 📷 App screenshots

Screenshots are stored in the `screenshot/` folder.

  ![Analytics](screenshot/Screenshot%202026-05-01%20133246.png)

  ![Add Lead](screenshot/Screenshot%202026-05-01%20132849.png)

  ![Lead Detail](screenshot/Screenshot%202026-05-01%20133001.png)

  ![Notes](screenshot/Screenshot%202026-05-01%20133209.png)

  ![Dashboard](screenshot/Screenshot%202026-05-01%20132054.png)

  ![Lead Listing](screenshot/Screenshot%202026-05-01%20132301.png)

---
