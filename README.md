# InterviewHub

A production-grade Interview Management System built with React 19, Express.js, and MongoDB Atlas.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite, Tailwind CSS, Framer Motion, React Router DOM |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Auth | JWT (Access + Refresh Tokens) |
| File Storage | Cloudinary |
| Deployment | Netlify (Frontend), Render (Backend) |

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Cloudinary account

### Installation

```bash
# Clone the repo
git clone <repo-url>
cd InterviewHub

# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install
```

### Environment Variables

Copy `.env.example` to `.env` in the `server/` directory and fill in your credentials.

### Running Development Servers

```bash
# Backend (from server/)
npm run dev

# Frontend (from client/)
npm run dev
```

## User Roles

| Role | Registration | Approval |
|------|-------------|----------|
| Candidate | Public | Email verification |
| HR | Public | Admin approval + Document verification |
| Interviewer | Public | Admin approval + Document verification |
| Admin | Database only | N/A |
