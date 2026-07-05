# WolfTasks — Full-Stack Task Management System

A robust, modern task and project management application built with a full-stack architecture. The platform features an **Angular Client** and a **Node.js/Express Backend REST API**, providing a seamless experience for team collaboration, task assignment, and real-time tracking[cite: 1, 4, 5].

---

## 🚀 Architecture Overview

The workspace is split into two independent modules:
1. **Frontend (`WolfTasksClient`)**: Single Page Application (SPA) powered by Angular 21, implementing reactive forms and dynamic routing[cite: 1, 2].
2. **Backend (`WolfTasksServer`)**: Production-ready minimal REST API powered by Express and SQLite, configured for rapid hosting and deployment[cite: 4, 5].

---

## 🛠️ Tech Stack

### Client (Frontend)
- **Framework:** Angular 21[cite: 1]
- **State Management & Async Operations:** RxJS[cite: 1]
- **Routing & Forms:** Angular Router, Angular Forms (Reactive/Template)[cite: 1]
- **Testing & Styling:** Vitest, Prettier (Code Formatting)[cite: 1]

### Server (Backend)
- **Runtime Env:** Node.js (>= 18)[cite: 4]
- **Framework:** Express.js[cite: 4, 5]
- **Database:** SQLite3[cite: 4, 5]
- **Security & Auth:** JSON Web Tokens (JWT), BcryptJS, Helmet (HTTP Headers Security)[cite: 4, 5]
- **Utility:** Cors, Dotenv, Morgan (HTTP request logger)[cite: 4]

---

## 🌟 Key Features

- **User Authentication:** Secure registration and login using encrypted password hashing and stateless JWT Bearer token guards[cite: 4, 5].
- **Team Management:** Ability to create teams, structure workspaces, and manage specific team membership roles.
- **Project Workspaces:** Organize tasks inside separate dedicated project scopes.
- **Task Control Actions:** CRUD operations on tasks, priority setup, assignment states, status flows, and inline task commenting[cite: 5, 7].
- **Deployment Ready:** Configured configuration structures targeting services like Render with database persistency options.

---

## 📋 Core API Endpoints

All data requests following authentication endpoints require a valid `Authorization: Bearer <JWT_TOKEN>` header[cite: 5].

### Authentication
- `POST /api/auth/register` — Create a user profile[cite: 5].
- `POST /api/auth/login` — Returns a secure token and profile payload[cite: 5].

### Workspace Resources
- `GET | POST /api/teams` — View or instantiate collaborative teams[cite: 5].
- `POST /api/teams/:teamId/members` — Provision a user into a target team workspace[cite: 5].
- `GET | POST /api/projects` — Pull or set up explicit team development projects[cite: 5].

### Board Operations
- `GET | POST /api/tasks` — Fetch project scopes or append brand new board tasks[cite: 5].
- `PATCH | DELETE /api/tasks/:id` — Perform atomic updates or delete tasks[cite: 5].
- `GET | POST /api/comments` — Review target logs or comment directly on structural cards[cite: 5].

---

## 💻 Local Quickstart Guide

### Prerequisites
Make sure you have **Node.js (v18+)** and **npm** installed on your workstation[cite: 4, 6].

### 1. Repository Instantiation
Clone your repository or navigate directly to the root folder.

### 2. Backend Environment Launch
```bash
cd WolfTasksServer

# Install dependencies
npm install

# Initialize local SQLite configuration and schema seeding (Optional)
npm run seed

# Fire up the development listener
npm start
