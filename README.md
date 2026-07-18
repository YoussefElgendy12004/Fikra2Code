# Fikra 2Code - Complete Guide

> A modern web application for **Fikra 2Code Academy**, teaching programming to kids aged 7-14 using Scratch and Python.

---

## 📁 Project Structure

```
fikra2code/
├── backend/                 # Node.js + Express + MongoDB API
│   ├── server.js            # Main server entry point
│   ├── .env                 # Environment variables
│   ├── package.json         # Backend dependencies
│   ├── seed.js              # Sample data script
│   ├── middleware/
│   │   └── auth.js          # JWT auth & admin middleware
│   ├── models/
│   │   ├── User.js          # Student accounts
│   │   ├── Task.js          # Lessons/tasks
│   │   └── Submission.js    # Homework submissions
│   └── routes/
│       ├── auth.js          # Login / Signup
│       ├── tasks.js         # Task CRUD
│       └── submissions.js   # Submit / view homework
│
└── frontend/                # Next.js + Tailwind CSS
    ├── next.config.js       # Next.js config with rewrites
    ├── tailwind.config.js   # Custom theme colors
    ├── package.json         # Frontend dependencies
    ├── public/
    │   └── favicon.svg       # App icon
    ├── pages/
    │   ├── index.js         # Landing page (Hero, Courses, Methodology, CTA)
    │   ├── login.js         # Student login
    │   ├── signup.js        # Student signup
    │   ├── dashboard.js     # Student: view tasks + progress
    │   ├── task/[id].js     # Task details + submit homework
    │   └── admin.js         # Admin: create tasks, view submissions
    ├── components/
    │   └── Navbar.js        # Navigation with auth state
    └── styles/
        └── globals.css      # Global styles + custom scrollbar
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, Tailwind CSS |
| **Backend** | Node.js, Express, MongoDB (Mongoose) |
| **Auth** | JWT (JSON Web Token) |
| **Styling** | Tailwind CSS with custom brand colors |

---

## 🚀 How to Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (local or MongoDB Atlas)

### 1. Start MongoDB
```bash
# If using local MongoDB
mongod --dbpath=/path/to/data
```

Or create a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and copy your connection string.

### 2. Setup & Run Backend
```bash
cd backend
npm install

# Create .env (already included) - edit MONGO_URI if needed
# MONGO_URI=mongodb://localhost:27017/fikra2code

npm run seed    # Optional: creates admin + sample tasks
npm run dev     # Starts server on http://localhost:5000
```

### 3. Setup & Run Frontend
```bash
cd frontend
npm install
npm run dev     # Starts on http://localhost:3000
```

---

## 🔑 Key Features

### Public Landing Page
- Academy intro for kids aged 7-14
- Scratch & Python course descriptions
- Teaching methodology (4 steps)
- Call-to-action to Sign Up
- Link to Facebook page

### Authentication
- **Sign Up**: Students register with name, email, password
- **Login**: Secure JWT-based authentication
- **Protected Routes**: Dashboard and task pages require login

### Student Dashboard
- View all available tasks (Scratch & Python)
- See completed vs pending tasks
- Submit homework: Scratch remix links or Python code
- Progress bar showing completion rate

### Homework System
| Type | What Student Does | System Saves |
|------|-------------------|--------------|
| **Scratch** | Opens project, makes Remix, submits link | Remix URL + marks completed |
| **Python** | Writes code in the text area | Code text + marks completed |

### Admin (Simple)
- Add new tasks (Scratch or Python)
- View all student submissions with names
- See which students completed which tasks
- To access: use the admin demo account (`admin@fikra2code.com` / `admin123`)

---

## 👥 Sample Data (from seed.js)

After running `npm run seed`:

| Account | Email | Password | Role |
|---------|-------|----------|------|
| Admin | `admin@fikra2code.com` | `admin123` | Admin |
| Student | `ahmed@student.com` | `student123` | Student |

**Sample Tasks Created:**
- Scratch Easy: "Make the Cat Dance!"
- Scratch Medium: "Catch the Apple!"
- Scratch Hard: "Space Adventure"
- Python Easy: "Hello Python!"
- Python Medium: "Number Guessing Game"

---

## 💡 Code Design Notes

- **Simple & Clean**: No over-engineering. Basic CRUD with clear file separation.
- **Comments**: Every file and route includes descriptive comments.
- **Error Handling**: Try/catch blocks on all async routes, user-friendly error messages.
- **Security**: Passwords hashed with `bcryptjs`, JWT tokens used for auth, no plain-text passwords stored.
- **Responsive**: Mobile-friendly design with Tailwind responsive classes.
- **Beginner Friendly**: Code avoids complex patterns; easy to read and extend.

---

## 🌐 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | No | Register new student |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Current user info |
| GET | `/api/tasks` | No | All active tasks |
| GET | `/api/tasks/:id` | No | Single task |
| POST | `/api/tasks` | Admin | Create task |
| POST | `/api/submissions` | Yes | Submit homework |
| GET | `/api/submissions/my` | Yes | My submissions |
| GET | `/api/submissions` | Admin | All submissions |

---

## 🎨 Design Choices

- **Colors**: Bright, playful palette (`fikra-blue`, `fikra-teal`, `fikra-orange`) — appealing to kids.
- **Rounded Corners**: Heavy use of `rounded-[2.5rem]` for a friendly, modern feel.
- **Gradients**: Subtle gradient backgrounds and buttons for visual interest.
- **Icons**: Emoji-based icons for easy understanding by young users.
- **Typography**: System font stack for fast loading and readability.

---

## 📝 Customization Ideas (Future)

- Add a real grading system for Python (auto-check output)
- Add lesson video links
- Add parent/teacher accounts
- Add progress certificates
- Integrate with Scratch API for automatic remix verification
- Add more interactive Scratch templates

---

## 📄 License & Credits

Built for **Fikra 2Code Academy** as an MVP demonstration.
Not intended for production without further security hardening (e.g., HTTPS, rate limiting, input sanitization, stronger JWT secrets).
