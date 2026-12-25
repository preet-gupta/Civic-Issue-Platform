# CivicPulse — Civic Issue Reporting Platform

A full-stack web application enabling citizens to report local civic issues (potholes, water supply, streetlights, garbage, drainage) with location pins and photos, track resolution progress transparently, and allow municipal admins to manage and resolve issues efficiently.

## Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS v4, React Router v7, Leaflet (OpenStreetMap), Recharts, Lucide Icons
- **Backend *(Meeting 2)*:** Node.js, Express.js, JWT Authentication, bcryptjs, Multer
- **Database *(Meeting 2)*:** MongoDB Atlas (Mongoose)
- **Cloud / AWS *(Meeting 3)*:** Amazon S3 (image uploads), Amazon EC2 (backend hosting), Amazon SNS (optional status alerts)

## Project Structure

```text
civic-issue-platform/
├── frontend/              # React.js + Tailwind CSS client application
├── backend/               # Node.js + Express.js REST API (Meeting 2)
├── PROJECT_WORK_DONE.md   # Detailed file-by-file documentation & architecture guide
├── .gitignore
└── README.md
```

## Milestones

- [x] **Meeting 1 (Dec 30):** Responsive Frontend with all pages, components, forms, maps, charts & mock service layer (`v0.1-meeting1`)
- [ ] **Meeting 2 (Jan 5):** Backend APIs, MongoDB, Auth & Frontend-Backend Integration
- [ ] **Meeting 3 (Jan 9):** AWS Integration, Testing, Deployment & Final Evaluation

## Features Implemented (Meeting 1 — Frontend)

- **Landing Page (`/`):** Hero banner, live City Pulse stats, 3-step workflow, category links, top upvoted issues
- **Public Issue Feed (`/issues`):** URL-synced search, category, status, sort filters, and live upvote toggling
- **Issue Detail (`/issues/:id`):** Full photo, Resolution Proof photo (when resolved), interactive Leaflet map pin, chronological status timeline
- **Auth (`/login`, `/signup`):** Inline validation, password toggle, quick demo credential buttons, role-based route guards
- **Report Issue (`/report`):** Validated form, interactive click-to-pin Leaflet map + GPS button, photo upload validation & preview
- **Citizen Dashboard (`/dashboard`):** KPI cards, status tabs, personal report history & pending-issue deletion
- **Admin Console (`/admin`):** KPI cards, Recharts Donut & Bar analytics, filterable management table, status update modal, and demo data reset

## Demo Accounts (Meeting 1 Mock Data)

| Role | Email | Password |
|---|---|---|
| **Citizen** | `citizen@civicpulse.in` | `password123` |
| **Admin** | `admin@civicpulse.in` | `admin123` |

*(You can also click **Quick Demo Credentials** on the `/login` page.)*

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

*(Note for Windows PowerShell users with restricted script execution: use `npm.cmd install` and `npm.cmd run dev`.)*

### Build & Lint

```bash
cd frontend
npm run lint
npm run build
```

## Git Branching Strategy

- `main` — stable milestone builds (`v0.1-meeting1`, `v0.2-meeting2`, `v1.0-final`)
- `develop` — active integration branch
- `feature/*` — individual module branches merged into `develop`

## Documentation

See [`PROJECT_WORK_DONE.md`](./PROJECT_WORK_DONE.md) for a complete file-by-file breakdown, data flow diagrams, engineering decisions, and the 5-minute Meeting 1 demo script.
