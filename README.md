# SmartHire 🎯

A full-stack job application tracker built with the MERN stack.  
Helps job seekers organize their entire placement journey — from applying to offer.

🌐 **[Live Demo](https://coruscating-figolla-a10933.netlify.app)** &nbsp;|&nbsp; 
📂 **[Backend Repo](https://github.com/Satwikag936/smarthire)**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=white)

---

## 📌 Features

- 🔐 **JWT Authentication** — Secure signup/login with bcrypt password hashing
- 📋 **Application Tracker** — Add, edit, and manage all job applications in one place
- 🔄 **Kanban Pipeline** — Drag applications through Applied → Shortlisted → Interview → Offer → Rejected
- 🔔 **Follow-up Reminders** — Set reminder dates so you never miss a follow-up
- 📄 **Resume Manager** — Store and manage multiple resume links
- 📊 **Analytics Dashboard** — Visual charts (Recharts) showing application stage breakdown
- 🔒 **Protected Routes** — All data is user-specific, verified via JWT middleware

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router DOM, Axios, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose ODM |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Hosting | Netlify (frontend), Render (backend), MongoDB Atlas (database) |

---

## 🏗️ Architecture
Client (React - Netlify)

↓  HTTP requests with JWT in Authorization header

Server (Express - Render)

↓  Mongoose queries

Database (MongoDB Atlas)

**Collections:** `users` · `applications` · `reminders` · `resumes`

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js v18+
- MongoDB (local) or MongoDB Atlas account

### Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server` folder:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

```bash
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:5173`

---

## 📁 Project Structure

smarthire/

├── client/                 # React frontend

│   ├── src/

│   │   ├── components/     # Reusable UI components

│   │   ├── pages/          # Route-level pages

│   │   ├── context/        # Auth context (Context API)

│   │   └── utils/          # Axios config, helpers

│   └── public/

│       └── _redirects      # Netlify SPA routing fix

├── server/                 # Express backend

│   ├── models/             # Mongoose schemas

│   ├── routes/             # API route handlers

│   ├── middleware/         # JWT auth middleware

│   └── server.js           # Entry point

└── README.md

---

## 🔐 Key Implementation Details

**JWT Authentication Flow:**
1. User logs in → server verifies bcrypt hash → issues signed JWT
2. JWT stored in `localStorage` on frontend
3. Every API request sends JWT in `Authorization: Bearer <token>` header
4. Auth middleware calls `jwt.verify()` — invalid/expired tokens return 401

**Data Isolation:**
Every query filters by `userId` from the verified JWT — users can only access their own data.

**Deployment Fix:**
Added `_redirects` file in Netlify (`/* /index.html 200`) to handle React SPA client-side routing.

---

## 🌐 Live Deployment

| Service | URL |
|---------|-----|
| Frontend | [coruscating-figolla-a10933.netlify.app](https://coruscating-figolla-a10933.netlify.app) |
| Backend | [smarthire-backend-j6tr.onrender.com](https://smarthire-backend-j6tr.onrender.com) |
| Database | MongoDB Atlas (AWS ap-south-1) |

---

## 👩‍💻 Author

**Aiswarya Satwika Gannavarapu**  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Satwika-blue?logo=linkedin)](https://linkedin.com/in/aiswarya-satwika-gannavarapu)
[![GitHub](https://img.shields.io/badge/GitHub-Satwikag936-black?logo=github)](https://github.com/Satwikag936)
