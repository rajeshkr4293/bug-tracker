#  Bug Tracker / Issue Tracker (Jira Clone)

A full-stack Bug Tracking System inspired by Jira, built using the MERN stack (with PostgreSQL instead of MongoDB). This application allows teams to manage projects, track issues, and collaborate efficiently using a Kanban-style workflow.

---

##  Live Features

- 🔐 User Authentication (JWT-based login/register)
- 📁 Project Management (Create & view projects)
- 🎫 Ticket Management (Create, update, delete issues)
- 🔄 Kanban Board (To Do → In Progress → Done)
- 🔍 Filter & Search Tickets
- 💬 Comment System (Backend implemented)
- ⚡ Real-time-like UI updates
- 🧩 RESTful API architecture

---

## 🧰 Tech Stack

### 🔹 Frontend
- React.js (Vite)
- Tailwind CSS
- Axios
- React Router

### 🔸 Backend
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcrypt (password hashing)

---

## 🗂️ Project Structure

bug-tracker/
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── routes/
│ ├── middleware/
│ ├── server.js
│ └── .env
│
├── frontend/
│ ├── src/
│ ├── components/
│ ├── pages/
│ ├── api/
│ └── App.jsx

---

## ⚙️ Setup Instructions

###🔹 Backend Setup

````bash````

cd backend

npm install

---
 
### Create .env file:

PORT=5000
DATABASE_URL=your_postgres_connection
JWT_SECRET=your_secret_key

---

### Run server:

npm run dev

---

### Frontend Setup

cd frontend

npm install

npm run dev

---

### 🔌 API Endpoints
🔐 Auth
POST /api/auth/register
POST /api/auth/login
📁 Projects
GET /api/projects
POST /api/projects
🎫 Tickets
GET /api/tickets/:projectId
POST /api/tickets
PUT /api/tickets/:id
DELETE /api/tickets/:id
PUT /api/tickets/:id/status
💬 Comments
POST /api/comments
GET /api/comments/:ticketId

---



