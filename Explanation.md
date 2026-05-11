# Explanation.md — Architecture Deep Dive

## 1. Database Schema Design

### Why embed Notes inside Lead?

Notes are always displayed within a lead detail view and are never queried independently. Embedding them avoids a separate collection join, simplifies reads, and keeps each lead document self-contained.

### Why embed Activities inside Lead?

Activities represent lifecycle events such as `created`, `status_changed`, `note_added`, and `field_updated`. Embedding them makes the lead timeline available in one document read and avoids join complexity.

### Why `followUpDate` is a first-class field?

Follow-up scheduling is a key CRM workflow. Storing `followUpDate` as a `Date` enables:
- range queries for overdue and today follow-ups
- sorting leads by next action urgency
- efficient dashboard aggregations

### Why these indexes?

The Lead schema defines indexes for the most common query patterns:
- `{ name: 1 }`
- `{ phone: 1 }`
- `{ status: 1, createdAt: -1 }`
- `{ source: 1, createdAt: -1 }`
- `{ createdAt: -1 }`

These indexes support search, filtering, and sorting without expensive in-memory operations.

### Why Mongoose?

Mongoose provides schema validation, middleware hooks, and developer ergonomics. It supplements the request-level validation performed by `express-validator` and reduces accidental invalid writes.

---

## 2. API Design Decisions

### Why REST?

A CRM with CRUD workflows maps naturally to REST. The API is simple, predictable, and easy to consume from the React frontend.

### Why `/api/v1`?

Versioning from the start allows future API changes without breaking current clients.

### Why separate `POST /:id/notes`?

Appending a note is semantically different from updating lead fields. A dedicated route preserves atomic `$push` updates and avoids race conditions that can occur with full-document updates.

### Why `GET /leads/export` before `GET /leads/:id`?

Express route order matters. Defining `/export` before `/:id` prevents `export` from being interpreted as a dynamic ID.

### Why `GET /users/directory` is accessible to agents?

The directory is used to populate the assigned agent dropdown when creating or editing leads. It returns only safe metadata (`name`, `email`, `role`) and requires authentication.

---

## 3. Architecture Choices

### Controller → Service → Repository

This layered architecture enforces separation of concerns:
- Controllers handle HTTP validation and responses.
- Services implement business rules and orchestration.
- Repositories execute database queries.

Benefits:
- simpler maintenance
- clearer test boundaries
- easier persistence swaps

### Centralized error handling

A single `errorHandler` middleware standardizes JSON errors and removes duplicated `try/catch` logic.

### Logging with Winston

Winston provides log levels and structured output. It is more scalable than `console.log` and allows future integration with log aggregators.

---

## 4. Authentication & RBAC

### Bootstrap admin flow

There is no public registration endpoint. The first admin is created via `POST /api/v1/auth/bootstrap` or by running `npm run seed`.

### JWT strategy

The login route issues a JWT containing `{ id, role }`. This token is used for all protected routes.

### Roles

- `admin` — full user management and lead deletion
- `agent` — lead creation/editing, notes, dashboard access

### `mustChangePassword`

New or reset users receive `mustChangePassword: true`. The frontend forces a redirect to `/change-password` until the password is updated.

### `isActive` enforcement

If `isActive` is `false`, login is blocked and every authenticated request is rejected. Redis caches active status, but revocation is immediate after cache invalidation.

---

## 5. Redis Caching

### Cache-aside design

Redis is used for dashboard metrics and user active status.
- dashboard stats cached for 60s
- user active state cached and invalidated on updates

This reduces repeated aggregation work and speeds dashboard responses.

### Resilience

The cache service wraps Redis calls in try/catch. If Redis is unavailable, the app falls back to MongoDB.

### Why `ioredis`?

`ioredis` supports clustering and retry logic, making it a better choice for production-ready Redis usage.

---

## 6. Frontend Architecture

### Routing

React Router protects application pages:
- `/login` is public
- all other pages require authentication
- `/change-password` is forced when needed
- `/users` is available only to admins

### Auth state

Auth state is persisted in `localStorage` through `AuthContext`:
- `crm_token`
- `crm_user`

Axios attaches the JWT to every request and clears auth state on `401`.

### Role-based UI

Admins can manage users; agents can manage leads and dashboard data.

---

## 7. Trade-offs and assumptions

| Decision | Trade-off |
|---|---|
| JWT in `localStorage` | Easier implementation, but less secure than `httpOnly` cookies |
| Embedded notes/activities | Simpler reads, but larger lead documents over time |
| React Context | Lightweight, but not ideal for very complex state |
| CRA (`react-scripts`) | Works for demos, but Vite offers faster builds |

Assumptions:
- The app is intended for internal/demo use
- Lead ownership is a free-text field rather than a user reference
- Search is query-based rather than full-text

---

## 8. Future improvements

- Secure `httpOnly` cookies and refresh tokens
- Automated tests with Jest, Supertest, and React Testing Library
- Bulk lead import/export (CSV/Excel)
- Email/SMS follow-up notifications
- Audit logging for lead and user changes
- Real-time collaboration with Socket.io
- Full-text search with Atlas Search or Elasticsearch
- CI/CD for container builds and deployments
