# Presentation: Real Estate CRM — Lead Management System

---

## Slide 1 — Title

**RealEstate CRM**
Lead Management System
Built on MERN Stack | Containerized with Docker

---

## Slide 2 — Problem Statement

Real estate teams lose leads because:
- Leads scattered across WhatsApp, Excel, email
- No central tracking of follow-up status
- No visibility into which source converts best
- Manual, error-prone process

**Solution:** A centralized, web-based Lead Management System with structured capture, tracking, and analytics.

---

## Slide 3 — Architecture Overview

```
Browser (React)
      │  HTTP/REST
      ▼
  Nginx (proxy /api)
      │
      ▼
Express API (Node.js)
  ┌───────────────┐
  │  Controller   │
  │  Service      │
  │  Repository   │
  └───────────────┘
      │ Mongoose
      ▼
   MongoDB
```

All three services run in Docker containers on a shared network.

---

## Slide 4 — Database Design

**Lead Document** (MongoDB)
```
name, phone, email         ← identity
budget, location           ← requirements
propertyType, source       ← classification
status                     ← pipeline stage
assignedAgent              ← ownership
notes[]                    ← embedded activity log
createdAt, updatedAt       ← timestamps
```

**Why embedded notes?** Notes are always accessed with the lead. No join needed. Atomic `$push` prevents race conditions.

---

## Slide 5 — API Design

RESTful API with versioning (`/api/v1`)

| Endpoint | Purpose |
|---|---|
| `GET /leads` | List with filter/sort/paginate |
| `POST /leads` | Create new lead |
| `GET /leads/:id` | Full lead detail |
| `PUT /leads/:id` | Update lead fields |
| `DELETE /leads/:id` | Remove lead |
| `POST /leads/:id/notes` | Append note |
| `GET /dashboard/stats` | Aggregated metrics |

---

## Slide 6 — Layered Architecture

**Controller → Service → Repository**

- **Controller**: Parse request, call service, send response. No logic.
- **Service**: Business rules, validation, error semantics.
- **Repository**: Mongoose queries only. Swappable.

Benefits: Testable, maintainable, scalable.

---

## Slide 7 — Key Features

✅ Lead Capture (9-field form with validation)
✅ Lead Listing (search, filter by source/status, sort, pagination)
✅ Lead Detail (full profile, status update, timestamped notes)
✅ Dashboard (5 stat cards, bar/pie/line charts)
✅ CRUD with proper HTTP status codes
✅ Centralized error handling
✅ Structured logging (Winston)
✅ Docker Compose (one command deploy)

---

## Slide 8 — Frontend Architecture

- **React 18** functional components + hooks
- **React Router v6** for client-side routing
- **Context API** (LeadContext) for shared state
- **Axios** with interceptors for API calls
- **Recharts** for interactive charts
- **CSS Custom Properties** for theming

Routes: `/` · `/leads` · `/leads/new` · `/leads/:id` · `/leads/:id/edit`

---

## Slide 9 — Demo Flow

1. Open `http://localhost:3000`
2. Dashboard → see stats (empty initially)
3. Add Lead → fill form → submit
4. Leads page → see lead in table, search/filter
5. Click view → Lead Detail
6. Update status (New → Contacted → Site Visit → Closed)
7. Add a note with timestamp
8. Return to Dashboard → stats updated

---

## Slide 10 — Scalability Considerations

- All lists are paginated (max 100/page) — no unbounded queries
- MongoDB compound indexes on all filter+sort combos
- Stateless API — horizontal scaling behind load balancer
- Redis can be added for dashboard caching (1 middleware line)
- Nginx handles static assets + compression + API proxy

---

## Slide 11 — Challenges & Assumptions

**Challenges:**
- Regex search requires escaping special chars (solved with `\\$&` sanitization)
- Docker healthcheck needed before backend starts (solved with `condition: service_healthy`)

**Assumptions:**
- Internal tool — no authentication implemented (JWT stub ready)
- Single currency (₹ INR)
- Agent names are free-text (no User model yet)

---

## Slide 12 — Future Scope

1. JWT Authentication + RBAC (admin / agent roles)
2. Redis caching for dashboard stats
3. WhatsApp/SMS integration on status change
4. Bulk lead import via CSV
5. Audit log (who changed what, when)
6. Real-time multi-agent updates via Socket.io
7. Atlas Search for fuzzy/full-text search
8. Automated test suite (Jest + Supertest + React Testing Library)
9. CI/CD pipeline (GitHub Actions → Docker Hub → cloud)

---

## Slide 13 — Thank You

**Tech Stack:** React · Node.js · Express · MongoDB · Docker

**Run it:**
```bash
docker-compose up --build
# Open http://localhost:3000
```
