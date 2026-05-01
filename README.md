# 🏠 RealEstate CRM — Lead Management System

A comprehensive lead management system for real estate teams, built with the MERN stack and containerized with Docker.

[📷 View Screenshots](#-app-screenshots)

## 🚀 Overview

A centralized web application to track leads from first contact through site visits and closed deals. The system solves common real estate CRM problems:
- scattered lead data across WhatsApp, Excel, and email
- poor follow-up visibility and status tracking
- lack of source analytics and conversion insights
- no single place for agent ownership and notes

## Setup

### Option 1 — Docker (Recommended)

**Prerequisites:** Docker and Docker Compose must be installed and running.

```bash
git clone <repo-url>
cd <project-dir>
docker-compose up --build
```

The frontend will be available at `http://localhost:3000` and the backend API at `http://localhost:5000/api/v1`.

If you want dummy data, run:

```bash
docker-compose exec backend npm run seed:dummy-leads
```

### Option 2 — Local

**Prerequisites:** Node.js 18+, MongoDB 6+ running locally.

```bash
# Backend
cd backend
npm install
npm run dev               # starts on :5000

# Frontend (new terminal)
cd frontend
npm install
npm start                 # starts on :3000
```

If you want dummy data, run:

```bash
cd backend
npm run seed:dummy-leads
```

---

## 🌱 Environment Variables

### Backend (`.env`)

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/crm
CORS_ORIGIN=http://localhost:3000
```

---

## Core Features

- **Dashboard** — status cards, source distribution, leads over time
- **Lead Listing** — search, filter by source/status, sort, and paginate
- **Lead Detail** — full lead profile, notes timeline, status management
- **Add / Edit Lead** — validated forms with inline feedback
- **Notes** — timestamped activity log embedded in each lead
- **Seed Data** — development script to generate dummy leads
- **Containerized** — Docker Compose for local deployment

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Recharts, Axios |
| Backend | Node.js, Express 4, Winston |
| Database | MongoDB 6, Mongoose ODM |
| Validation | express-validator + backend schema validation |
| Containerization | Docker, Docker Compose |

---

## 🏗️ Architecture

### Layered design

- **Controller**: HTTP layer that parses requests and returns responses
- **Service**: business logic, orchestration, and validation rules
- **Repository**: Mongoose data access only

This separation makes the app easier to maintain, test, and extend.

### API design

The backend exposes a RESTful API under `/api/v1`.
- Versioning from day one allows future API changes without breaking clients.
- The `POST /leads/:id/notes` endpoint is separate from lead updates to keep note appends atomic and safer than replacing lead fields.

### Database design

The lead document stores contact details, requirements, classification fields, status, agent ownership, and embedded notes.

- Notes are embedded because they are always accessed in the context of a lead.
- Embedding avoids joins and keeps note access atomic with lead operations.
- Indexes are defined for common query patterns:
  - `{ name: 1 }`
  - `{ phone: 1 }`
  - `{ status: 1, createdAt: -1 }`
  - `{ source: 1, createdAt: -1 }`
  - `{ createdAt: -1 }`

These support the lead listing filters, sorting, and pagination needs.

---

## ⚖️ Assumptions & Trade-offs

### Assumptions

- The app is an internal CRM/demo tool and does not include user authentication yet.
- Lead ownership is represented by free-text agent names rather than a user model.
- The system is designed for a single MongoDB deployment and local containerized development.
- Notes are accessed only in the context of a lead, so embedded storage is preferred.
- Search is implemented using flexible query filtering rather than full-text search.

### Trade-offs

- Embedding notes inside the lead document simplifies data access but increases document size over time.
- REST was chosen for a simpler CRUD-first API instead of GraphQL for this scope.
- Omitting authentication speeds development and demo setup but means the current version is not production-secured.
- Regex-based search is convenient for the UI but may need Atlas Search or text indexes for very large datasets.
- React Context is used instead of Redux to keep frontend state management lightweight for this demo app.

---

## 🧩 User flow

1. Open the app at `http://localhost:3000`
2. View dashboard statistics and chart summaries
3. Add a lead with budget, location, property type, source, and assigned agent
4. Search and filter leads in the list view
5. Open a lead to see details, add notes, and update status
6. Return to the dashboard to confirm metrics refresh

---

## 🔌 API Endpoints

### Leads  `Base: /api/v1/leads`

| Method | Path | Description |
|---|---|---|
| `GET` | `/` | List leads (search, filter, sort, paginate) |
| `POST` | `/` | Create lead |
| `GET` | `/:id` | Get lead by ID |
| `PUT` | `/:id` | Update lead |
| `DELETE` | `/:id` | Delete lead |
| `POST` | `/:id/notes` | Add note to lead |

**Query Parameters for `GET /`:**
- `search` — name/phone/email search
- `source` — Facebook | Google | Referral | Walk-in | Website | Other
- `status` — New | Contacted | Site Visit | Closed
- `sortBy` — createdAt | budget | name
- `sortOrder` — asc | desc
- `page` — page number (default: 1)
- `limit` — results per page (default: 10, max: 100)

### Dashboard  `Base: /api/v1/dashboard`

| Method | Path | Description |
|---|---|---|
| `GET` | `/stats` | Aggregated stats + chart data |

### Health

| Method | Path |
|---|---|
| `GET` | `/health` |

---

## 🌱 Future scope

- JWT authentication and agent/admin role-based access control
- Redis caching for dashboard metrics and lead list performance
- WhatsApp/SMS notification triggers on status change
- Bulk lead import/export via CSV or Excel
- Audit log for lead edits and note history
- Real-time multi-agent collaboration with Socket.io
- Atlas Search or Elasticsearch for scalable full-text search
- Automated test coverage with Jest, Supertest, and React Testing Library
- CI/CD pipeline to build, test, and deploy containers automatically

---

## 📷 App screenshots

Screenshots are stored in the `screenshot/` folder and shown here in order.

  ![Analytics](screenshot/Screenshot%202026-05-01%20133246.png)

  ![Add Lead](screenshot/Screenshot%202026-05-01%20132849.png)

  ![Lead Detail](screenshot/Screenshot%202026-05-01%20133001.png)

  ![Notes](screenshot/Screenshot%202026-05-01%20133209.png)

  ![Dashboard](screenshot/Screenshot%202026-05-01%20132054.png)

  ![Lead Listing](screenshot/Screenshot%202026-05-01%20132301.png)


---
