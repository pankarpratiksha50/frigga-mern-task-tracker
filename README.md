# frigga-mern-task-tracker

# DevTask — MERN Task & Issue Tracker

A full-stack task and issue management web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) following an MVC backend architecture. It lets developers and teams create, filter, search, update status, edit, and delete tasks with input validation and centralized error handling.

## Features
- Create, read, update, and delete (CRUD) tasks backed by MongoDB.
- Search tasks by title or description and filter by status (`todo`, `in-progress`, `done`) or priority (`low`, `medium`, `high`).
- Quick status dropdown updates on task cards and due-date support.
- Client-side form validation plus backend Mongoose validation and HTTP status codes (`200`, `201`, `400`, `404`, `500`).
- Loading states, inline error banners, and toast notifications.

## Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS
- **Backend:** Node.js, Express.js, CORS, dotenv, Nodemon
- **Database:** MongoDB (Mongoose ODM; tested locally on `127.0.0.1:27017/devtask` and compatible with MongoDB Atlas)
- **Tooling:** Git, GitHub, VS Code, Code0 VS Code Extension

## Application Architecture
- **Backend (MVC):**
  - `backend/config/db.js` — MongoDB connection handler.
  - `backend/models/Task.js` — Mongoose schema with field constraints and timestamps.
  - `backend/controllers/taskController.js` — CRUD logic, query filtering, ObjectId validation, and error handling.
  - `backend/routes/taskRoutes.js` — Express API routes (`/api/tasks`).
  - `backend/server.js` — App setup, CORS, `/api/health`, 404 handler, and centralized error middleware.
- **Frontend:**
  - `frontend/src/services/api.js` — Axios instance and CRUD API helpers.
  - `frontend/src/components/TaskForm.jsx` — Create/edit form with validation.
  - `frontend/src/components/TaskList.jsx` — Task cards, badges, status selector, edit/delete actions.
  - `frontend/src/App.jsx` — Filter state, API orchestration, loading/error/toast UI.

## Setup and Installation
1. Clone the repository:
   ```bash
   git clone [https://github.com/pankarpratiksha50/frigga-mern-task-tracker.git](https://github.com/pankarpratiksha50/frigga-mern-task-tracker.git)
   cd frigga-mern-task-tracker
