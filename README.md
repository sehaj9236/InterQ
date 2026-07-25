# InterQ

**InterQ** is an AI-powered mock interview platform that helps candidates practice for real interviews. It turns a resume into a personalized interview, runs the session with voice-based Q&A, and generates instant, structured performance feedback.

🔗 Live demo: [interqfrontend.onrender.com](https://interqfrontend.onrender.com)

---

## ✨ Features

- **Resume-based question generation** — Upload a PDF resume; the backend extracts the text and an AI model summarizes role, experience, projects, and skills.
- **Personalized interview questions** — 5 or 10 questions generated per session with a difficulty progression (easy → easy → medium → medium → hard), each with its own time limit.
- **Interview modes** — Practice for **HR** or **Technical** rounds.
- **Voice interaction** — Questions are read aloud with speech synthesis, and answers are captured via the browser's speech recognition.
- **Per-question timer** — Each question has a time limit; unanswered or overtime questions are auto-scored as 0.
- **AI-scored answers** — Every answer is scored on Confidence, Communication, and Correctness (0–10 each), with short natural-language feedback.
- **Interview reports** — A final report aggregates scores per question and overall, viewable per interview and exportable as a PDF.
- **Interview history** — Past interviews are saved per user and listed with role, mode, score, and status.
- **Credits system** — Each interview session costs credits; new users start with free credits, and more can be purchased.
- **Payments** — Credit top-ups are handled via Razorpay, with signature verification on the backend.
- **Google authentication** — Sign-in via Firebase Google Auth, with a JWT session cookie issued by the backend.

---

## 🛠 Tech Stack

**Frontend (`client/`)**
- React 19 + Vite
- Redux Toolkit / React Redux (state management)
- React Router DOM
- Tailwind CSS 4
- Firebase (Google Auth)
- Axios
- Recharts (score visualizations)
- jsPDF + jspdf-autotable (report export)
- Framer Motion (`motion`)

**Backend (`server/`)**
- Node.js + Express 5
- MongoDB + Mongoose
- JWT (`jsonwebtoken`) for auth sessions, via HTTP-only cookies
- Multer (resume file uploads)
- pdfjs-dist (PDF text extraction)
- OpenRouter API (`openai/gpt-4o-mini`) for question generation, resume parsing, and answer scoring
- Razorpay (payments)

---

## 📁 Project Structure

```
InterQ/
├── client/                     # React frontend
│   └── src/
│       ├── components/         # Step1SetUp, Step2Interview, Step3Report, Navbar, Footer, Timer, AuthModel
│       ├── pages/               # Home, Auth, InterviewPage, InterviewHistory, InterviewReport, Pricing
│       ├── redux/               # store.js, userSlice.js
│       └── utils/firebase.js    # Firebase client config
└── server/                     # Express backend
    ├── config/                  # DB connection, JWT token helper
    ├── controllers/             # auth, user, interview, payment
    ├── middlewares/              # isAuth (JWT), multer (uploads)
    ├── models/                   # User, Interview, Payment
    ├── routes/                   # /api/auth, /api/user, /api/interview, /api/payment
    └── services/                  # openRouter.service.js (AI), razorpay.service.js (payments)
```

---

## 🔌 API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/google` | Sign in / register via Google |
| GET  | `/api/auth/logout` | Clear session cookie |
| GET  | `/api/user/current-user` | Get the logged-in user |
| POST | `/api/interview/resume` | Upload & parse a resume (PDF) |
| POST | `/api/interview/generate-questions` | Generate 5 interview questions (deducts credits) |
| POST | `/api/interview/submit-answer` | Submit and score an answer |
| POST | `/api/interview/finish` | Finalize an interview and compute aggregate scores |
| GET  | `/api/interview/get-interview` | List the current user's past interviews |
| GET  | `/api/interview/report/:id` | Get the full report for one interview |
| POST | `/api/payment/order` | Create a Razorpay order for a credits plan |
| POST | `/api/payment/verify` | Verify payment and add credits |

All `/api/interview` and `/api/payment` routes require authentication via the `token` cookie.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- A MongoDB database (local or Atlas)
- A Firebase project with Google Auth enabled
- An [OpenRouter](https://openrouter.ai/) API key
- A [Razorpay](https://razorpay.com/) account (for payments)

### 1. Clone the repository
```bash
git clone https://github.com/sehaj9236/InterQ.git
cd InterQ
```

### 2. Set up the backend
```bash
cd server
npm install
```

Create a `.env` file in `server/`:
```env
PORT=6000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Run the server:
```bash
npm run dev
```

### 3. Set up the frontend
```bash
cd ../client
npm install
```

Create a `.env` file in `client/`:
```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
```

Run the frontend:
```bash
npm run dev
```

The client runs on Vite's default dev port (typically `http://localhost:5173`) and expects the API to be reachable per the base URL configured in the frontend's Axios setup.

> **Note:** The deployed backend currently allows CORS only from `https://interqfrontend.onrender.com`. For local development, update the `origin` in `server/index.js` (or make it environment-driven) to point to your local client URL.

---

## 🖥 How It Works

1. **Set up** — The candidate uploads a resume and selects a role, experience level, and interview mode (HR/Technical).
2. **Interview** — The AI generates 5 tailored questions. Each question is spoken aloud, the candidate answers by voice within a time limit, and each answer is scored in real time.
3. **Report** — After the last question, InterQ compiles a final report with an overall score, category breakdowns (confidence, communication, correctness), and per-question feedback — viewable in-app or downloadable as a PDF.

---

## 📄 License

No license file is currently included in this repository. Add one (e.g. MIT) if you intend for others to reuse this code.
