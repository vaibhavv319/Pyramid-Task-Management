# Pyramid — Task Management System

A full-stack task management app built for the AbleSpace Full Stack Developer
(Fresher) technical assessment — Part 1.

**Stack:** Next.js 14 (App Router) + Tailwind CSS on the frontend, NestJS +
MongoDB (Mongoose) on the backend, TypeScript throughout.

## Project structure

```
pyramid/
  backend/    NestJS API (auth, users, tasks, projects)
  frontend/   Next.js app (login, task board/list, task detail, projects, profile)
```

## Running locally

### 1. Backend

```bash
cd backend
cp .env.example .env
# edit .env — set MONGODB_URI to your MongoDB Atlas (or local) connection string,
# and set JWT_SECRET to any long random string
npm install
npm run start:dev
```

The API runs on `http://localhost:4000/api`.

### 2. Frontend

```bash
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:4000/api" > .env.local
npm run dev
```

The app runs on `http://localhost:3000`. It redirects to `/login` — click
**Continue as Guest** to create a session (no signup form needed).

## Features implemented

- **Guest login** — creates a guest user and issues a JWT, matching the "Continue
  as Guest" flow in the design.
- **Task board** — columns for To Do / Doing / Completed / On Hold, drag-and-drop
  between columns (updates status via the API), quick "Add Task" per column.
- **Task list view** — grouped table view, toggleable from the board view.
- **Task detail** — inline-editable title/description, status and priority
  dropdowns, due date, members, labels, subtasks (add/complete/delete), and
  comments.
- **Projects** — list view with priority, lead, and due date; create new projects.
- **Profile page** — edit full name, title, and username; matches the Figma
  profile screen.
- **Theme system** — light/dark mode plus 6 accent colors (Amber, Blue, Pink,
  Rose, Emerald, Black), persisted across refreshes via `localStorage`, with a
  blocking init script to avoid a flash of the wrong theme on load.
- **Responsive design** — collapsible sidebar drawer on mobile, responsive
  grids and stacked layouts on tablet/mobile breakpoints.

## Documented deviations

Per the assessment instructions, intentional deviations from the Figma design
are documented here rather than silently shipped:

- **Google login is stubbed, not implemented.** The button is rendered to
  match the design and calls a real backend endpoint (`POST /api/auth/google`),
  but that endpoint returns `501 Not Implemented` because wiring up real Google
  OAuth requires a registered OAuth client ID/secret and an approved redirect
  domain — credentials I don't have for this assessment. Guest login is fully
  functional and is the primary flow the design highlights anyway.
- **Drag-and-drop is native HTML5 DnD**, not a library like `dnd-kit` — kept
  the dependency footprint small. It supports moving cards between columns;
  it doesn't yet support reordering within the same column.
- Some finer visual details (exact shadow values, icon set) are approximated
  with `lucide-react` icons rather than pulled directly from Figma assets.

## Deployment

- **Frontend:** deploy to Vercel — set `NEXT_PUBLIC_API_URL` to your deployed
  backend's `/api` URL.
- **Backend:** deploy to Render/Railway/Fly.io — set `MONGODB_URI` (MongoDB
  Atlas free tier works well), `JWT_SECRET`, and `CORS_ORIGIN` to your deployed
  frontend's URL.

## Part 2 — Product Understanding

See `PART2.md` for the AbleSpace Caseload/Take Data workflow write-up.
