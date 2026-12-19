# frigga-mern-task-tracker

# DevTask — MERN Task & Issue Tracker

A full-stack task and issue management web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) using an MVC backend architecture. Users can create, search, filter, edit, update status, and delete tasks with client/server validation and centralized error handling.

## Features
- Full CRUD task management backed by MongoDB.
- Search by title/description and filter by status (`todo`, `in-progress`, `done`) or priority (`low`, `medium`, `high`).
- Quick status updates directly on task cards plus optional due dates.
- Input validation, HTTP status handling (`200`, `201`, `400`, `404`, `500`), loading states, inline errors, and toast notifications.

## Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS
- **Backend:** Node.js, Express.js, Mongoose, CORS, dotenv, Nodemon
- **Database:** MongoDB (tested locally on `127.0.0.1:27017/devtask` and compatible with MongoDB Atlas)
- **Tooling:** Git, GitHub, VS Code, Code0 VS Code Extension

## Application Architecture
- **Backend (MVC):**
  - `backend/config/db.js` — MongoDB connection logic.
  - `backend/models/Task.js` — Mongoose schema, enums, and timestamps.
  - `backend/controllers/taskControllers.js` — CRUD operations, filtering, ObjectId validation, error handling.
  - `backend/routes/taskRoutes.js` — Express routes (`/api/tasks`).
  - `backend/server.js` — Express app, CORS, `/api/health`, 404 handler, and centralized error middleware.
- **Frontend:**
  - `frontend/src/services/api.js` — Axios client and CRUD helpers.
  - `frontend/src/components/TaskForm.jsx` — Create/edit form with validation.
  - `frontend/src/components/TaskList.jsx` — Task cards, badges, quick status dropdown, edit/delete actions.
  - `frontend/src/App.jsx` — Filter state, API calls, loading/error/toast handling.

## Setup and Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/pankarpratiksha50/frigga-mern-task-tracker.git](https://github.com/pankarpratiksha50/frigga-mern-task-tracker.git)
   cd frigga-mern-task-tracker
   ```

2. Backend dependencies & environment setup:
   ```bash
   cd backend
   npm install
   npm install express mongoose cors dotenv
   npm install --save-dev nodemon
   ```
   Copy `.env.example` to `.env` (keep `.env` out of Git):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/devtask
   CLIENT_URL=http://localhost:5173
   ```

3. Frontend dependencies setup:
   ```bash
   cd ../frontend
   npm install
   npm install axios
   ```

## Instructions to Run

1. Start the backend server (`http://localhost:5000`):
   ```bash
   cd backend
   npm run dev
   ```

2. In a second terminal, start the frontend (`http://localhost:5173`):
   ```bash
   cd frontend
   npm run dev
   ```

## Screenshots / Demonstration
Add your screenshots inside `screenshots/` and keep the paths matching:
- `![DevTask UI](./screenshots/devtask-ui.png)`
- `![Backend and Frontend Running](./screenshots/terminal-running.png)`
- `![Code0 Extension Panel](./screenshots/code0-panel.png)`

## AI Development Experience (Code0)

Used the **Code0** extension in VS Code during the DevTask assessment to structure tasks, scaffold the MVC backend layout, and track implementation steps alongside manual verification.

### What Worked Well
- Initiated the MVC task/backend workflow (`config`, `models`, `controllers`, `routes`, `server.js`, `.env.example`).
- Kept milestone tracking clear while moving from API setup to the React + Vite UI.

### Manual Verification & Challenges Encountered
- Verified controller file naming (`taskControllers.js`) against route imports and confirmed the `"dev"` script in `backend/package.json`.
- Used a local MongoDB URI (`mongodb://127.0.0.1:27017/devtask`) for reliable testing while keeping `.env` excluded via `.gitignore`.
- Fixed Vite component import paths in `src/App.jsx` and resolved a `main -> main` Git push rejection before publishing.
- Observed local workspace/checkout warnings on initial runs, so every CRUD flow (create, refresh, update, delete) was tested end-to-end manually.

### Specific Code0 Development Tasks
| # | Task / Activity | How Code0 Was Used | Verification / Outcome |
|---|---|---|---|
| 1 | MVC Backend Scaffolding | Generated initial Express/Mongoose task plan | Confirmed `MongoDB Connected` and route/controller alignment |
| 2 | Env & DB Setup | Checked `.env.example` layout and secret hygiene | Configured local MongoDB URI; `.env` stayed untracked |
| 3 | Frontend Integration | Reviewed component structure for form/list views | Fixed import paths; verified CRUD in browser |
| 4 | Repo & Submission Prep | Recorded extension caveats and Git push notes | Pushed public repo with screenshots and docs |
