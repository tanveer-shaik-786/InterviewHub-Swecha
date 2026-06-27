# 🏗️ InterviewHub Architecture

> **Project:** InterviewHub  
> **Version:** 1.0.0  
> **Architecture Owner:** Tanveer  
> **Status:** In Development  

---

# Vision

InterviewHub is designed as a production-style AI-powered Interview Management System.

The project follows enterprise software architecture principles instead of a traditional CRUD application.

Primary goals:
* Clean Architecture
* Scalability
* Maintainability
* Security
* AI-Ready Design
* Cloud Native Deployment

---

# Technology Stack

## Frontend
* React 19
* Vite
* Tailwind CSS
* React Router
* Context API
* Framer Motion

Deployment:
* Vercel

---

## Backend
* Node.js
* Express.js
* MongoDB Atlas
* Firebase Authentication
* Cloudinary

Deployment:
* Render

---

## AI Platform
* Python
* FastAPI
* LangChain
* LangGraph
* LangSmith

---

# System Architecture

```
Users
  │
  ▼
React Frontend
  │
  ▼
Express Backend
  │
  ▼
MongoDB Atlas ── Cloudinary ── Firebase Authentication
  │
  ▼
AI Service
```

---

# Project Structure

```
InterviewHub/
├── client/
├── backend/
├── ai-service/
└── docs/
```

---

# Backend Architecture

```
Express
  │
  ▼
Routes
  │
  ▼
Controllers
  │
  ▼
Services
  │
  ▼
Database
```

---

# Core Layers

### Foundation Layer
* Express
* Routes
* Controllers
* Response Architecture
* Error Architecture
* Constants

### Infrastructure Layer
* MongoDB Atlas
* Firebase
* Cloudinary

### Business Layer
* Services
* Models
* Validation

### Feature Layer
* Authentication
* Jobs
* Applications
* Interviews
* Feedback
* Notifications

### AI Layer
* LangChain
* LangGraph
* LangSmith

---

# API Response Standard

## Success
```json
{
  "success": true,
  "message": "Job created successfully.",
  "data": {},
  "meta": {},
  "timestamp": "...",
  "requestId": "..."
}
```

## Error
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is already registered.",
    "statusCode": 409
  },
  "timestamp": "...",
  "requestId": "...",
  "path": "/api/auth/register"
}
```

Every API must follow this structure.

---

# User Roles

* Candidate
* HR
* Interviewer
* Admin

All users are stored inside one Users collection. Role-based authorization controls access.

---

# Authentication Flow

### Candidate
```
Register ──► Verify Email ──► Login
```

### HR
```
Register ──► Verify Email ──► Pending Approval ──► Admin Approval ──► Login
```

### Interviewer
```
Register ──► Verify Email ──► Pending Approval ──► Admin Approval ──► Login
```

### Admin
```
Created manually ──► Login
```

---

# File Storage

Cloudinary stores:
* Resumes
* Profile Images
* Company Logos

MongoDB stores only URLs.

---

# AI Philosophy

The AI never communicates directly with MongoDB.

Flow:
```
AI ──► Backend APIs ──► Business Logic ──► MongoDB
```

This ensures:
* Security
* Role Validation
* Centralized Business Logic

---

# Development Rules

* No hardcoded values.
* Use constants.
* Every API returns a standard response.
* Business logic belongs in Services.
* Controllers remain thin.
* Routes only define endpoints.
* No duplicated code.
* No direct database access from AI.

---

# Deployment

* **Frontend**: Vercel
* **Backend**: Render
* **Database**: MongoDB Atlas
* **Authentication**: Firebase
* **Files**: Cloudinary
* **AI**: Render

---

# Coding Standards

* Every file should contain: Purpose, Clear naming, Single responsibility.
* Every feature should include: Route, Controller, Service, Validation, Model.

---

# Current Progress

## Foundation
* ✅ Express
* ✅ Routing
* ✅ Controllers
* ✅ Constants
* ✅ Response Architecture
* ✅ Error Architecture

## Infrastructure
* ⏳ MongoDB Atlas
* ⏳ Firebase
* ⏳ Cloudinary

## Authentication
* ⏳ Pending

## Core Modules
* ⏳ Pending

## AI
* ⏳ Pending

---

# Long-Term Vision

InterviewHub should evolve from a university project into a production-ready recruitment platform with integrated AI assistance, scalable backend architecture, and cloud-native deployment.
