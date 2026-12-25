# CivicPulse — Civic Issue Reporting Platform

A full-stack web application enabling citizens to report local civic issues (potholes, water supply, streetlights, garbage, drainage) with location pins and photos, track resolution progress transparently, and allow municipal admins to manage and resolve issues efficiently.

## Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Axios, Leaflet (OpenStreetMap), Recharts, Lucide Icons
- **Backend:** Node.js, Express.js, JWT Authentication, bcryptjs, Multer *(Meeting 2)*
- **Database:** MongoDB Atlas (Mongoose) *(Meeting 2)*
- **Cloud (AWS):** Amazon S3 (image uploads), Amazon EC2 (backend hosting), Amazon SNS (optional status alerts) *(Meeting 3)*

## Project Structure

```text
civic-issue-platform/
├── frontend/     # React.js + Tailwind CSS client application
├── backend/      # Node.js + Express.js REST API (Phase 2)
├── .gitignore
└── README.md
```

## Milestones

- **Meeting 1 (Dec 30):** Responsive Frontend with all pages, components, forms & mock data
- **Meeting 2 (Jan 5):** Backend APIs, MongoDB, Auth & Frontend-Backend Integration
- **Meeting 3 (Jan 9):** AWS Integration, Testing, Deployment & Final Evaluation

## Getting Started (Frontend — Meeting 1)

```bash
cd frontend
npm install
npm run dev
```

*(Note for Windows PowerShell users with restricted script execution: use `npm.cmd install` and `npm.cmd run dev`.)*

## Git Branching Strategy

- `main` — stable milestone builds (`v0.1-meeting1`, `v0.2-meeting2`, `v1.0-final`)
- `develop` — active integration branch
- `feature/*` — individual module branches merged into `develop`
