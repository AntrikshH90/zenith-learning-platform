# Zenith Learning Platform

A **front-end learning platform** prototype (Vite + React SPA) with courses, notes, quizzes, practice, and leaderboards. Everything — including user accounts, progress, and XP — is persisted to `localStorage`, so the entire app runs statically in the browser and is built to a single HTML file for easy free hosting.

## Stack

- Vite 7 + React 19 + TypeScript + Tailwind CSS 4.
- react-router-dom (routing), framer-motion, lucide-react, @headlessui/react, react-hot-toast, react-dropzone.
- No backend server in this repo: auth/data live in `src/store.ts` (`localStorage`). The `package.json` also lists `express`/`mongoose`/`jsonwebtoken`/etc. for a planned API, but no server code is included.

## Features

- **Auth flow** — register, login, email-style verification (demo code `123456`), protected/public route wrappers.
- **Dashboard** — user avatar, XP, rank, study-time, streak.
- **Courses** — course listings, course detail pages (`/courses/:id`).
- **Notes** — view and upload notes (dropzone upload).
- **Quizzes** — quiz listing and take-quiz pages with results.
- **Practice** — practice page with questions.
- **Leaderboard** — ranked users.
- **Settings** — profile/settings page.

## Getting started

```bash
npm install
npm run dev        # vite dev server
```

Production build (emits a single self-contained HTML file via `vite-plugin-singlefile`):

```bash
npm run build
npm run preview
```

Deploy to Vercel using `vercel.json` (rewrites all routes to `index.html`). See `zenith-free-hosting-guide.md`, `zenith-learning-roadmap.md`, and `zenith-research-report.md` for additional context.

## Repository layout

```
src/App.tsx            routes + protected/public wrappers
src/main.tsx           entry
src/store.ts           persistent data layer (User, Course, Note, Quiz, QuizResult)
src/context/AuthContext.tsx  client-side auth (login/register/verify/XP)
src/pages/             Landing, Login, Register, Verify, Dashboard, Courses, CourseDetail, Notes, UploadNote, Quizzes, TakeQuiz, Practice, Leaderboard, Settings
src/components/        shared UI (BootScreen, layout, ZenithLogo)
vercel.json            static hosting config
```
