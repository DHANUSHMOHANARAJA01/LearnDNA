# LearnDNA

> Learn the way your brain actually works.

LearnDNA decodes your cognitive learning profile through 5 questions and generates a
fully personalized learning blueprint — rendered as an interactive visual roadmap — for
any topic you want to master.

---

## What It Does

1. **Cognitive Profiling** — Answer 5 questions about how you naturally learn
2. **Blueprint Generation** — Input any topic, get a personalized study roadmap
3. **Visual Roadmap** — Interactive D3.js visualization of your learning path
4. **Progress Tracking** — Check off milestones as you complete them

---

## Tech Stack

- **Frontend:** React + Vite + D3.js + Framer Motion
- **Backend:** Node.js + Express → Cloud Run
- **AI:** Gemini 1.5 Pro (two-stage agentic pipeline)
- **Auth:** Firebase Authentication
- **Database:** Firestore
- **Hosting:** Vercel (frontend) + Google Cloud Run (backend)

---

## Local Setup

### Prerequisites
- Node.js 20+
- GCP project with Gemini API enabled
- Firebase project

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Fill in all env vars
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Fill in all env vars
npm run dev
```

---

## Deploy

### Backend → Cloud Run

```bash
cd backend
gcloud builds submit --config cloudbuild.yaml
```

### Frontend → Vercel

```bash
cd frontend
vercel --prod
```

---

## Architecture

Two-stage Gemini agentic pipeline:

```
Stage 1: User answers → Gemini → JSON cognitive profile
Stage 2: Profile + topic → Gemini → JSON blueprint
Frontend: Blueprint JSON → D3.js → Interactive roadmap
```

---

## Environment Variables

See `.env.example` in both `frontend/` and `backend/` directories.

---

## License

MIT
