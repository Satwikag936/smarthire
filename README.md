# SmartHire 🎯

A full-stack job application tracking platform that helps job seekers organize and manage their entire placement journey in one place.

## 🌐 Live Demo
[SmartHire Live](https://coruscating-figolla-a10933.netlify.app)

## 📌 Features

- 🔐 **Authentication** — Secure signup/login with JWT tokens
- 📋 **Application Tracker** — Add and manage all job applications
- 🔄 **Status Pipeline** — Track status from Applied → Interview → Offer/Rejected
- 🔔 **Reminders** — Set follow-up reminders for applications
- 📄 **Resume Manager** — Store and manage multiple resume versions
- 📊 **Analytics Dashboard** — Visual charts showing application statistics
- 🔒 **Protected Routes** — Only logged in users can access their data

## 🛠️ Tech Stack

**Frontend:**
- React.js
- Tailwind CSS
- React Router DOM
- Axios
- Recharts

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

**Deployment:**
- Frontend → Netlify
- Backend → Render
- Database → MongoDB Atlas

## 🚀 How to Run Locally

### Prerequisites
- Node.js installed
- MongoDB installed

### Backend Setup
```bash
cd server
npm install
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

### Environment Variables
Create a `.env` file in server folder:
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
PORT=5000