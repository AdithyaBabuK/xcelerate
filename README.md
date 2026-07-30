# ⚡ Xcelerate - Next-Gen AI-Powered Learning Management System (LMS)

An enterprise-grade, full-stack Learning Management System (LMS) designed for learners and instructors. **Xcelerate** combines interactive course delivery, gamified progress tracking, a community discussion forum, a tutor management studio, and AI-driven guidance powered by Google Gemini.

---

## 🎓 CODETECH INTERNSHIP DETAILS

- **Internship ID**: CITS4857
- **Task Name**: Learning Management System (LMS)
- **Domain**: Full-Stack Web Development

---

## 🌟 Key Features

### 📖 Learner Portal
- **Interactive Course Hub**: Filter courses by category (Development, Design, Data Science, AI/ML), search terms, and difficulty level.
- **LMS Video Player**: Seamless course player with module/lesson progression and instant completion toggles.
- **Wishlist & Bookmarks**: Save favorite courses for quick access.
- **Profile & Progress Analytics**: Track total learning hours, enrolled courses, current streak, and earned badges.

### 🏆 Gamification & Leaderboards
- **Points & Streaks**: Earn XP by completing lessons, maintaining daily study streaks, and engaging in community discussions.
- **Tiered Badges**: Unlock Bronze, Silver, Gold, and Platinum badges based on overall performance.
- **Real-Time Leaderboard**: Compete with top learners across the platform.

### 💬 Community Discussion Forum
- **Topic Channels**: General, Web Dev, AI & Data Science, Career Guidance, and Feedback.
- **Q&A Threads**: Create discussion threads, post answers, and upvote community contributions.

### 🧑‍🏫 Tutor Studio & Instructor Hub
- **Instructor Dashboard**: Overview of total students enrolled, total revenue, course ratings, and active discussions.
- **Analytics & Course Management**: Manage course curriculum, view student completion rates, and analyze engagement metrics.
- **Instant Role Switcher**: Toggle seamlessly between Learner Mode and Tutor Mode.

### 🤖 AI Mentor Integration
- **Gemini AI Integration**: Interactive AI assistant for personalized study guidance, concept explanations, and learning support.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Motion (Framer Motion)
- **Icons**: Lucide React
- **AI SDK**: `@google/genai`
- **HTTP Client**: Centralized Fetch API client with `VITE_API_URL` environment configuration & auto-failover

### Backend
- **Framework**: FastAPI (Python 3.13)
- **ASGI Server**: Uvicorn
- **Database ORM**: SQLAlchemy 2.0 (Async) + Alembic
- **Database Engine**: SQLite (Local) / PostgreSQL (Production)
- **Caching**: Redis (with in-memory fallback)
- **Authentication**: OAuth2 JWT Tokens (`pyjwt`) + Password Hashing (`passlib[bcrypt]`)
- **Validation**: Pydantic v2 + `email-validator`

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v18+ recommended)
- **Python** (v3.10+ recommended)

---

### 1. Set Up & Run Backend (FastAPI)

Navigate to the `backend` directory:

```bash
cd backend
```

Create and activate a virtual environment(optional):

```bash
# Windows
python -m venv .venv
.venv\Scripts\activate

# macOS / Linux
python3 -m venv .venv
source .venv/bin/activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Launch the FastAPI backend server:

```bash
python run.py
```

### 2. Set Up & Run Frontend (React + Vite)

In a new terminal, navigate to the `Frontend` directory:

```bash
cd Frontend
```

Install Node dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000` (or `http://localhost:5173`).

---

## 🌐 Production Deployment Guide

### Backend Deployment (Railway / Render)
1. Deploy the `backend` folder to Railway or Render.
2. Ensure environment variables are set:
   - `CORS_ORIGINS`: Allowed frontend origins (e.g. `https://your-frontend.vercel.app`)
   - `SECRET_KEY`: Production secret key
   - `PORT`: Automatically assigned by Railway
3. Railway automatically detects the `backend/Procfile`:
   `web: uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}`

### Frontend Deployment (Vercel / Netlify)
1. Deploy the `Frontend` folder to Vercel or Netlify.
2. Configure the build environment variable:
   ```env
   VITE_API_URL=https://your-backend-api.up.railway.app/api/v1
   ```
   *Note: Always use `https://` in production to prevent browser Mixed Content policy blocking.*

---

## 📝 License

Distributed under the MIT License. Demo project developed for CodeTech Solutions Internship.