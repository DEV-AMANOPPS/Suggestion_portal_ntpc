# NTPC Smart Suggestion Management Portal

A full-stack MERN application where NTPC employees submit workplace-improvement
suggestions (problem → proposed solution → expected impact & benefits), and
admins review them through a detailed status pipeline:

**Pending → Under Review → Approved / Rejected → Implemented**

Two account types are supported: **Employee** and **Admin**, each with its own
registration/login flow and dashboard.

---

## Tech stack

**Backend:** Node.js, Express, MongoDB (Mongoose), JWT (access + rotating
refresh tokens via httpOnly cookie), bcrypt, helmet, rate limiting.

**Frontend:** React (Vite), React Router, Tailwind CSS, Axios (with silent
token refresh), lucide-react icons, react-hot-toast.

---

## Project structure

```
ntpc-suggestion-portal/
├── backend/
│   ├── config/db.js
│   ├── controllers/        # auth, suggestion, admin logic
│   ├── middleware/         # JWT auth guard, role guard, error handler
│   ├── models/             # User, Suggestion
│   ├── routes/
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/axios.js    # axios instance + auto refresh
    │   ├── context/AuthContext.jsx
    │   ├── components/
    │   ├── pages/
    │   └── App.jsx
    └── .env.example
```

---

## 1. Prerequisites

- Node.js 18+
- A MongoDB instance — either local (`mongod`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

---

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:

- `MONGO_URI` — your local or Atlas connection string
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` — any long random strings
  (e.g. generate with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)
- `ADMIN_INVITE_CODE` — a code you choose; anyone registering as Admin must
  enter it. This keeps admin signup from being open to anyone with the
  register page.

Start the server:

```bash
npm run dev      # nodemon, auto-restarts on changes
# or
npm start
```

The API runs at `http://localhost:5000/api`. Check it's alive:
`GET http://localhost:5000/api/health`

---

## 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev
```

Visit `http://localhost:5173`.

---

## 4. Using the app

1. Go to **Register**, choose **Employee** or **Admin**.
   - Employee registration needs: name, email, password, employee ID, department.
   - Admin registration additionally needs the `ADMIN_INVITE_CODE` you set in the backend `.env`.
2. **Employees**: submit a suggestion (title, category, problem statement,
   proposed solution, expected impact, expected benefits, priority, optional
   estimated savings), then track it on their dashboard.
3. **Admins**: see every suggestion across all departments on the Admin
   Dashboard, filter/search, open any suggestion, add a remark, and move it
   through the status pipeline. Every change is logged in that suggestion's
   review timeline.

---

## 5. Security notes

- Passwords are hashed with bcrypt (12 rounds), never returned in API responses.
- Access tokens are short-lived (15 min, in memory on the client); refresh
  tokens are httpOnly cookies with rotation on every refresh.
- Role-based route guards exist both on the backend (`requireRole` middleware)
  and frontend (`ProtectedRoute`), so employee/admin views can't be reached
  by the wrong role even by guessing URLs.
- Rate limiting is applied to auth endpoints and globally on `/api`.

## 6. Suggested next steps

- Add email notifications when a suggestion's status changes.
- Add file attachments (e.g. photos of the issue) via S3 or Cloudinary.
- Add a "likes / supporting employees" count for popular suggestions.
- Deploy backend to Render/Railway and frontend to Vercel/Netlify; set
  `CLIENT_URL` (backend) and `VITE_API_URL` (frontend) to the deployed URLs.
