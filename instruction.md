You are a senior full-stack architect and engineer. Build a production-grade Lead Management System (Mini CRM) for a real estate use case using the MERN stack.

## 🎯 Objective
Develop a scalable, cleanly structured, and containerized web application with proper backend architecture, API design, and frontend integration.

---

## 🧱 Tech Stack (MANDATORY)
- Frontend: React (functional components + hooks)
- Backend: Node.js + Express
- Database: MongoDB (Mongoose ODM)
- Containerization: Docker + Docker Compose
- Optional: Redis (for caching/session) or message broker if justified

---

## 🏗️ Architecture Requirements (VERY IMPORTANT)
- Follow scalable design patterns:
  - Layered architecture (Controller → Service → Repository)
  - Separation of concerns
  - Use DTOs where needed
- Use modular folder structure
- Write clean, maintainable, production-quality code
- Environment-based configs (.env)

---

## 📦 Core Features

### 1. Lead Capture
Create API + UI form to add a lead with:
- Name
- Phone Number
- Email
- Budget
- Location
- Property Type (1/2/3 BHK, Plot, etc.)
- Lead Source (Facebook, Google, Referral, etc.)

Add extra useful fields if needed (e.g., createdAt, updatedAt, assignedAgent).

---

### 2. Lead Listing Page
- Table view showing:
  - Name
  - Contact
  - Budget
  - Location
  - Source
  - Status

#### Features:
- Search (name/phone)
- Filter (source, status)
- Sort (date, budget)
- Pagination (important for scalability)

---

### 3. Lead Detail View
- Full lead information
- Add notes/comments (with timestamps)
- Update lead status:
  - New
  - Contacted
  - Site Visit
  - Closed

---

### 4. Dashboard
Provide APIs + UI for:
- Total leads
- Leads by source
- Conversion rate
- Status distribution

---

## 🔌 Backend Requirements
- RESTful API design
- CRUD operations for leads
- Validation using middleware (Joi / express-validator)
- Centralized error handling
- Logging (basic)
- Proper HTTP status codes

---

## 🎨 Frontend Requirements
- Clean UI using React
- Use Axios or Fetch for API integration
- Form validation (client-side + server-side)
- State management (Context API or Redux Toolkit)
- Reusable components

---

## 🐳 DevOps / Deployment
- Dockerize frontend, backend, and database
- Use docker-compose to run entire system
- Add separate services:
  - frontend
  - backend
  - mongodb
  - (optional) redis
- Ensure everything runs with a single command

---

## 📂 Deliverables (VERY IMPORTANT)

### 1. Full Project Codebase
- Organized folder structure
- Backend and frontend separated
- Ready to run

---

### 2. README.md
Include:
- Project overview
- Tech stack
- Setup instructions (Docker + local)
- API endpoints
- Environment variables
- How to run

---

### 3. Explanation.md (Deep Dive)
Explain:
- Database schema design (WHY this structure?)
- API design decisions (WHY REST? WHY routes?)
- Architecture choices (WHY layered?)
- Trade-offs and assumptions
- Scalability considerations
- Future improvements

---

### 4. Presentation (10–15 slides)
Create PPT or Google Slides content covering:
- Problem statement
- Architecture diagram
- Database design
- API flow
- Key features
- Demo flow
- Challenges & assumptions
- Future scope

---

## 📈 Quality Expectations
- Production-level code (not beginner code)
- Avoid unnecessary complexity but ensure scalability
- Follow naming conventions and best practices
- Include comments only where needed

---

## 🚫 Avoid
- Monolithic messy code
- Hardcoding values
- No validation
- No error handling

---

## ✅ Output Format
- Provide complete code files
- Use proper file naming
- Include Docker setup
- Include all required documentation files

---

If any requirement is unclear, make reasonable assumptions and document them in Explanation.md.