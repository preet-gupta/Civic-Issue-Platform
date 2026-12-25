# CivicPulse — Complete Record of Work Done & How Everything Works

> **Last Updated:** Dec 25, 2026  
> **Project:** CivicPulse — Civic Issue Reporting Platform  
> **Current Milestone:** **Meeting 1 (Frontend — Due Dec 30, 2026)** — **Complete & Build Verified**  
> **Project Location:** `C:\Users\Victus\.gemini\antigravity\scratch\civic-issue-platform`  
> **Purpose of this file:** Complete reference of every file created, every technical decision made, and exactly how the entire frontend works so you can study it and explain every part to your Tech Head and evaluators.

---

## 1. Executive Summary

We have completed the **entire Meeting 1 Frontend** for **CivicPulse**, a full-stack Civic Issue Reporting Platform.

- **What IS built right now:** A fully interactive, responsive React.js + Tailwind CSS web application with 9 routes, role-based views (Guest, Citizen, Admin), interactive OpenStreetMap pinning, photo upload preview with validation, URL-synced filtering, upvote toggling, chronological status timeline, Recharts analytics, toast notifications, and browser persistence via `localStorage`.
- **What is NOT built yet:** Node.js + Express backend, MongoDB database, real `bcrypt` password hashing / JWT verification (**Meeting 2 — Due Jan 5**), and AWS S3 photo storage + AWS EC2 deployment (**Meeting 3 — Due Jan 9**).

---

## 2. Environment, Tools & Packages Installed

### System Checks Performed
| Tool | Version Detected | Notes |
|---|---|---|
| Node.js | `v24.18.1` | Runtime for Vite, npm, and future Express backend |
| npm | `11.16.0` | On this Windows machine, PowerShell blocks `npm.ps1`, so we use **`npm.cmd`** instead |
| Git | `2.52.0.windows.1` | Version control |

### Frontend Dependencies (`frontend/package.json`)
| Package | Version | Why We Installed It |
|---|---|---|
| `react` / `react-dom` | `^19.3.1` | Core UI library for component-based development |
| `vite` | `^8.4.5` | Modern, fast dev server and production bundler (replaces deprecated CRA) |
| `@tailwindcss/vite` / `tailwindcss` | `^4.3.5` | Utility-first CSS framework for clean, responsive mobile-first layouts |
| `react-router-dom` | `^7.18.8` | Client-side routing (SPA navigation without full page reloads) |
| `leaflet` / `react-leaflet` | `^1.9.4` / `^5.0.0` | Free interactive OpenStreetMap maps (no paid Google Maps key needed) |
| `recharts` | `^3.11.3` | Responsive Donut/Pie and Bar charts for the Admin Console |
| `lucide-react` | `^1.96.0` | Consistent, lightweight vector UI icons |
| `oxlint` (dev) | `^1.98.0` | Fast JavaScript/React linter |

---

## 3. Git Repository & Commit History

Initialized a Git repository inside `civic-issue-platform/` with the `main` / `develop` branching workflow required by your Tech Head:

| Branch | Commit Hash | Message | What It Contains |
|---|---|---|---|
| `main` | `38ef911` | `chore: initial project structure and React Vite frontend setup` | Root `.gitignore`, `README.md`, `backend/README.md`, Vite React scaffold, installed dependencies |
| `develop` | `a92b419` | `feat(frontend): build responsive Meeting 1 CivicPulse UI with mock service layer` | All pages, components, contexts, services, mock data, utils, 7 SVG assets (43 files changed, +4144 / -305 lines) |
| `develop` → `main` | *(release tag `v0.1-meeting1`)* | `refactor(frontend): polish effects, modal state, README and Meeting 1 docs` | Stale-request race-condition guards, keyed `StatusUpdateModal` form, updated `README.md`, `PROJECT_WORK_DONE.md`, merged to `main` and tagged `v0.1-meeting1` |

> **Next Git step (before Meeting 1):** Once you create an empty GitHub repository, run:
> ```powershell
> git remote add origin <YOUR_GITHUB_REPO_URL>
> git push -u origin main develop --tags
> ```

---

## 4. Complete Project Structure

```text
civic-issue-platform/
├── .gitignore                        # Ignores node_modules, dist, .env secrets, logs, temp uploads
├── README.md                         # Project overview, stack, structure, run commands
├── PROJECT_WORK_DONE.md              # This complete documentation file
├── backend/
│   └── README.md                     # Placeholder for Meeting 2 Node/Express/MongoDB API
└── frontend/
    ├── index.html                    # Single HTML shell with Google Fonts & <div id="root">
    ├── package.json                  # Dependencies and npm scripts (dev, build, lint, preview)
    ├── vite.config.js                # React + Tailwind CSS v4 Vite configuration
    ├── public/
    │   ├── favicon.svg               # Custom teal map-pin browser icon
    │   └── images/                   # 7 offline-ready category/proof SVG illustrations
    │       ├── issue-pothole.svg
    │       ├── issue-water.svg
    │       ├── issue-streetlight.svg
    │       ├── issue-garbage.svg
    │       ├── issue-drainage.svg
    │       ├── issue-resolved.svg
    │       └── issue-other.svg
    └── src/
        ├── main.jsx                  # Entry point — mounts <App /> into #root
        ├── App.jsx                   # Providers + Navbar/Footer shell + all 9 routes
        ├── index.css                 # Tailwind v4 + Leaflet CSS + brand theme tokens
        ├── utils/
        │   ├── constants.js          # Categories, statuses, departments, colors, map default
        │   ├── formatters.js         # Date, datetime, relative time, user initials
        │   └── validators.js         # Pure JS validation for Login, Signup, Report, Image
        ├── data/
        │   ├── mockUsers.js          # 3 starter accounts (2 Citizens, 1 Admin)
        │   └── mockIssues.js         # 8 realistic civic issues matching MongoDB schema
        ├── services/
        │   ├── authService.js        # Mock login/signup/session/logout (localStorage)
        │   └── issueService.js       # Mock CRUD, filter/sort, upvote, status update, stats
        ├── context/
        │   ├── AuthContext.jsx       # Global auth state & useAuth() hook
        │   └── ToastContext.jsx      # Global popup notifications & useToast() hook
        ├── components/
        │   ├── common/
        │   │   ├── Navbar.jsx        # Sticky role-aware header + mobile drawer
        │   │   ├── Footer.jsx        # Footer with links, stack info, milestone badge
        │   │   ├── ProtectedRoute.jsx# Route guard checking auth & allowedRoles
        │   │   ├── StatusBadge.jsx   # Colored pill badge for issue status
        │   │   ├── CategoryBadge.jsx # Subtle pill badge for issue category
        │   │   ├── Modal.jsx         # Reusable backdrop modal with Escape-key support
        │   │   ├── EmptyState.jsx    # Clean placeholder when lists/filters have no items
        │   │   └── Loader.jsx        # Spinner shown during async operations
        │   ├── issues/
        │   │   ├── IssueCard.jsx     # Card used in Home & Issues Feed with upvote button
        │   │   ├── IssueFilters.jsx  # Search, Category, Status, Sort, and Reset bar
        │   │   ├── StatusTimeline.jsx# Chronological vertical history of status updates
        │   │   ├── IssueMap.jsx      # Dual-mode Leaflet map (view pin / click-to-pin)
        │   │   └── ImageUploader.jsx # Photo picker with MIME/size validation & preview
        │   └── dashboard/
        │       ├── StatCard.jsx      # KPI metric card (value, icon, accent, hint)
        │       └── StatusUpdateModal.jsx # Admin modal to change status/dept/remark/proof photo
        └── pages/
            ├── HomePage.jsx          # / — Hero, stats, workflow, categories, top issues
            ├── IssuesPage.jsx        # /issues — Public feed with URL-synced filters
            ├── IssueDetailPage.jsx   # /issues/:id — Full details, proof photo, map, timeline
            ├── LoginPage.jsx         # /login — Form + one-click Demo Credential buttons
            ├── SignupPage.jsx        # /signup — New citizen registration form
            ├── ReportIssuePage.jsx   # /report — Protected issue submission + map + GPS
            ├── CitizenDashboardPage.jsx # /dashboard — Citizen's own reports & KPI cards
            ├── AdminDashboardPage.jsx   # /admin — Executive console, Recharts, table
            └── NotFoundPage.jsx      # * — Clean 404 fallback page
```

*(Note: Default unused Vite template file `frontend/src/App.css` was deleted to keep the codebase clean.)*

---

## 5. Deep File-by-File Explanation

### A. Root & Configuration Files
- **`.gitignore`**: Protects the repo from committing huge folders (`node_modules/`, `dist/`), OS junk (`Thumbs.db`, `.DS_Store`), editor folders, temp uploads, and secret `.env` files.
- **`frontend/vite.config.js`**: Registers `@vitejs/plugin-react` (JSX & Fast Refresh) and `@tailwindcss/vite` (Tailwind CSS v4 compiler).
- **`frontend/index.html`**: The single HTML file in our SPA. Loads Google Fonts (`Inter` for body text, `Plus Jakarta Sans` for headings), sets the favicon and page title (`CivicPulse — Report & Track Local Civic Issues`), and mounts React inside `<div id="root">`.
- **`frontend/src/index.css`**:
  - Imports `@import "tailwindcss";` and `@import "leaflet/dist/leaflet.css";`.
  - Declares custom theme tokens (`--color-brand-50` through `--color-brand-900`, centered on civic teal `#0f766e`).
  - Sets `.leaflet-container { z-index: 1; }` so interactive maps **never overlap** the sticky Navbar (`z-50`) or Modals (`z-[1000]`).
- **`frontend/public/images/*.svg`**: 7 custom vector illustrations for every category and verified resolution proof. Because they are local SVGs, they load instantaneously offline and never break during a live presentation.

### B. Utilities (`src/utils/`)
- **`constants.js`**: Central config file so we never hardcode strings in multiple places:
  - `ISSUE_CATEGORIES` (6 categories: Roads & Potholes, Water Supply, Streetlight / Electricity, Garbage & Sanitation, Drainage, Other)
  - `ISSUE_STATUSES` (`Reported`, `In Progress`, `Resolved`, `Rejected`)
  - `DEPARTMENTS` (7 choices including `Unassigned`)
  - `STATUS_STYLES` (consistent badge classes, dot color, and hex codes reused by Recharts!)
  - `CATEGORY_COLORS` (distinct border/background pills)
  - `DEFAULT_MAP_CENTER` (`[28.6139, 77.209]` — New Delhi)
- **`formatters.js`**:
  - `formatDate(iso)` → `"25 Dec 2026"` (`en-IN` locale)
  - `formatDateTime(iso)` → date + time for timeline entries
  - `formatRelativeTime(iso)` → `"Just now"`, `"15m ago"`, `"6h ago"`, `"4d ago"`, or falls back to date after 30 days
  - `getInitials(name)` → `"Preet Sharma"` → `"PS"` for the Navbar avatar circle
- **`validators.js`**:
  - `validateLogin` — valid email format, password ≥ 6 chars
  - `validateSignup` — adds name ≥ 2 chars and `password === confirmPassword`
  - `validateIssueForm` — title (6–120 chars), category required, description (20–2000 chars), address required
  - `validateImageFile` — strictly allows only `image/jpeg`, `image/png`, `image/webp` and max size `5 MB`

### C. Mock Data & Service Layer (`src/data/` & `src/services/`)
- **`mockUsers.js`**: Holds 3 starter accounts using the planned MongoDB shape (`_id`, `name`, `email`, `password`, `role`, `createdAt`):
  - Citizen: `citizen@civicpulse.in` / `password123` (`role: 'user'`)
  - Citizen 2: `ananya@civicpulse.in` / `password123` (`role: 'user'`)
  - Admin: `admin@civicpulse.in` / `admin123` (`role: 'admin'`)
- **`mockIssues.js`**: Holds 8 realistic civic issues across all 6 categories and all 4 statuses. Each record matches the planned MongoDB `issues` schema:
  - `_id`, `title`, `description`, `category`, `status`, `department`
  - `location: { address, lat, lng }`
  - `imageUrl`, `resolutionImageUrl`
  - `reportedBy: { _id, name, email }`
  - `upvotes: [userId, ...]`, `upvoteCount: Number`
  - `statusHistory: [{ status, remark, updatedBy, updatedAt }]`
  - `createdAt`, `updatedAt`
  - Uses relative timestamps (`hoursAgo(n)`) so issues always look fresh whenever you open the demo.
- **`authService.js`**:
  - Uses two `localStorage` keys: `civicpulse_users_v1` (registered users) and `civicpulse_session_v1` (active logged-in session).
  - `login(email, password)`: finds matching user, strips password via `sanitizeUser()`, stores `{ user, token: 'mock-jwt-<id>' }`, returns session.
  - `signup({ name, email, password })`: checks duplicate email, appends new user with `role: 'user'`, auto-logs them in.
  - `getStoredSession()` & `logout()`: reads/clears active session.
  - Includes a small `delay()` (250–350 ms) so loading/disabled button states behave just like a real backend!
- **`issueService.js`**:
  - Uses `localStorage` key `civicpulse_issues_v1`.
  - Every method returns a **Promise** matching a real future REST endpoint:
    - `getAll({ search, category, status, sort })` → filters by keyword/category/status and sorts by `newest`, `oldest`, or `upvotes`.
    - `getById(id)` → returns single issue or throws `'Issue not found.'`.
    - `getByUser(userId)` → returns citizen's own submitted issues.
    - `create(payload, currentUser)` → creates new issue with `status: 'Reported'`, initial self-upvote (`upvoteCount: 1`), and first `statusHistory` log entry.
    - `update(id, updates)` → updates issue fields & `updatedAt`.
    - `delete(id)` → removes issue.
    - `toggleUpvote(id, userId)` → toggles `userId` in `upvotes` array and syncs `upvoteCount`.
    - `updateStatus(id, { status, department, remark, resolutionImageUrl }, adminUser)` → updates status/department/proof photo and **appends** a new timestamped entry to `statusHistory`.
    - `getStats()` → computes `total`, `reported`, `inProgress`, `resolved`, `rejected`, `totalUpvotes`, `statusData` (for PieChart), and `categoryData` (for BarChart).
    - `resetDemoData()` → restores original 8 demo issues anytime.

### D. Global Contexts (`src/context/`)
- **`AuthContext.jsx`**:
  - Initializes session from `authService.getStoredSession()` inside `useState(() => ...)` so refreshing the page **keeps you logged in**.
  - Provides `{ user, token, isAuthenticated, isAdmin, login, signup, logout }` via `useAuth()`.
  - Uses `useMemo` and `useCallback` to avoid unnecessary re-renders.
- **`ToastContext.jsx`**:
  - Maintains an array of active toast notifications `{ id, message, type }`.
  - `showToast(message, type)` pushes a toast and automatically removes it after **3.8 seconds**.
  - Supports `success`, `error`, and `info` styles with icons and manual dismiss button.

### E. Key Reusable Components (`src/components/`)
- **`Navbar.jsx`**: Sticky top bar with backdrop blur. Displays different links depending on who is logged in:
  - Guest → Home, Explore Issues, Report Issue, Log In, Sign Up
  - Citizen → adds **My Dashboard**, avatar initials, and Logout
  - Admin → adds **Admin Console**, avatar initials, and Logout
  - Collapses cleanly into a mobile slide-down menu on smaller screens (`md:hidden`).
- **`ProtectedRoute.jsx`**:
  - Checks `isAuthenticated`: if false, renders `<Navigate to="/login" state={{ from: location.pathname }} replace />`.
  - Checks `allowedRoles`: if logged-in user doesn't have the required role, redirects them to their own dashboard (`/admin` or `/dashboard`).
- **`IssueCard.jsx`**: Displays thumbnail, floating `StatusBadge`, `CategoryBadge`, relative time, clamped title/description, location pin, reporter & department, and interactive upvote button. Uses `e.preventDefault(); e.stopPropagation();` on the upvote button so clicking upvote doesn't navigate away to the detail page.
- **`IssueFilters.jsx`**: Responsive 12-column grid with live search input, Category dropdown, Status dropdown, Sort dropdown, and conditional **Reset filters** button (only shown when a filter is active).
- **`StatusTimeline.jsx`**: Renders a vertical border line with status-specific icons (`FileWarning`, `Clock`, `CheckCircle2`, `XCircle`), remarks, timestamps, and author names.
- **`IssueMap.jsx`**:
  - Built with `react-leaflet` v5 and OpenStreetMap tiles.
  - Defines a custom `L.divIcon` SVG marker pin styled in brand teal (`#0f766e`) with white ring & shadow — solves Vite's broken default marker PNG issue!
  - Works in two modes: `interactive={false}` (read-only pin on `/issues/:id`) and `interactive={true}` (registers `useMapEvents({ click })` on `/report` to pick coordinates).
- **`ImageUploader.jsx`**: Hidden `<input type="file" accept="image/jpeg,image/png,image/webp" />` triggered by a styled dropzone button. Runs `validateImageFile()` before reading via `FileReader.readAsDataURL()` to display an instant preview with a **Remove** button.
- **`Modal.jsx`**: Reusable dialog with blurred backdrop, click-outside-to-close, `Escape` key listener, and scrollable body (`max-h-[75vh]`).
- **`StatusUpdateModal.jsx`**: Admin modal that lets an admin change `status`, assign `department`, write a mandatory `remark`, and — **only when status is `Resolved`** — upload an optional **Resolution Proof Photo**.

### F. Pages (`src/pages/`)
1. **`HomePage.jsx` (`/`)**: Gradient hero section with live **City Pulse Snapshot** stats card, 3-step "How CivicPulse Works" cards, 6 clickable Category Department tiles (linking to `/issues?category=...`), top 3 most-upvoted issues, and bottom CTA banner.
2. **`IssuesPage.jsx` (`/issues`)**: Loads/filters issues through `issueService.getAll()` and keeps search/category/status/sort synchronized with the browser URL using `useSearchParams()`. Includes count label, `Loader`, `EmptyState`, and responsive 1→2→3 column card grid.
3. **`IssueDetailPage.jsx` (`/issues/:id`)**: 8/4 responsive layout. Left side: large photo, badges, ID, full description, Upvote + Admin Update + Delete buttons, conditional green **Resolution Proof Photo** card, and `StatusTimeline`. Right side: metadata sidebar + read-only `IssueMap` showing exact `lat, lng`.
4. **`LoginPage.jsx` (`/login`)**: Split brand/form layout, **Quick Demo Credentials** one-click buttons for Citizen & Admin, show/hide password toggle, inline errors, and smart redirect back to `location.state.from`.
5. **`SignupPage.jsx` (`/signup`)**: Validated registration form that creates a new citizen account (`role: 'user'`) and sends them straight to `/dashboard`.
6. **`ReportIssuePage.jsx` (`/report`)**: Protected 7/5 layout. Left: title (`max 120` counter), category, description (`max 2000` counter), address, `ImageUploader`. Right: interactive `IssueMap` picker, **Use GPS** browser geolocation button, live Latitude/Longitude readout, and info note explaining future AWS S3 upload.
7. **`CitizenDashboardPage.jsx` (`/dashboard`)**: Citizen-only view with welcome message, 4 `StatCard` KPIs, status filter tabs, horizontally scrollable table of the user's own issues, and Delete button enabled **only for `Reported` issues** (once work begins, citizens can't delete it).
8. **`AdminDashboardPage.jsx` (`/admin`)**: Admin-only view with 4 KPI cards (including live resolution rate %), **Recharts Donut Chart** (Issues by Status using exact status hex colors), **Recharts Bar Chart** (Issues by Category), searchable/filterable management table, **Update** button opening `StatusUpdateModal`, **Delete** button, and **Reset Demo Data** button.
9. **`NotFoundPage.jsx` (`*`)**: Clean 404 fallback page with link back Home.

---

## 6. How Core Workflows Work (Diagrams)

### App Startup & Architecture
```mermaid
flowchart TD
    HTML["index.html (#root)"] --> MAIN["src/main.jsx"]
    MAIN --> APP["App.jsx"]
    APP --> BR["BrowserRouter"]
    BR --> AP["AuthProvider (useAuth)"]
    AP --> TP["ToastProvider (useToast)"]
    TP --> SHELL["Navbar + Routes + Footer"]
    SHELL --> PAGES["Pages (Home, Issues, Detail, Report, Dashboards)"]
    PAGES --> SVC["Services (authService / issueService)"]
    SVC --> LS[("localStorage (Meeting 1)")]
    SVC -.->|"Meeting 2 Swap"| API["Express REST API + MongoDB"]
```

### Reporting a New Issue
```mermaid
flowchart LR
    U["Logged-in Citizen"] --> FORM["ReportIssuePage Form"]
    FORM -->|"Click map / GPS"| MAP["IssueMap (lat, lng)"]
    FORM -->|"Select photo"| IMG["ImageUploader (MIME/5MB check -> Base64)"]
    FORM -->|"Submit"| VAL["validateIssueForm()"]
    VAL -->|"Valid"| CREATE["issueService.create()"]
    CREATE --> LS[("Saved to localStorage")]
    LS --> NAV["Redirect to /issues/:newId + Success Toast"]
```

### Admin Status Update & Live Analytics Refresh
```mermaid
flowchart LR
    A["Admin clicks Update"] --> MOD["StatusUpdateModal"]
    MOD -->|"Status + Dept + Remark + Optional Proof"| UPD["issueService.updateStatus()"]
    UPD --> HIST["Appends entry to statusHistory[]"]
    HIST --> LS[("Saved to localStorage")]
    LS --> RELOAD["loadAll() refreshes Table + KPIs + Recharts Charts"]
```

---

## 7. Key Engineering Decisions (Great Points to Mention in Evaluation)

1. **Decoupled Service Layer (`src/services/`):** UI components never read/write `localStorage` directly. They call Promise-based methods (`issueService.getAll()`, `authService.login()`), so in **Meeting 2** we only replace the inside of those 2 files with Axios HTTP calls—zero UI rewrites!
2. **Schema-Matched Mock Data:** Every mock object uses the exact field names our MongoDB documents will use (`_id`, `location: { address, lat, lng }`, `statusHistory[]`, `upvoteCount`).
3. **Custom Leaflet SVG Pin (`L.divIcon`):** Prevents the common Vite production bug where Leaflet's default PNG marker paths break after bundling.
4. **URL-Synced Filters (`useSearchParams`):** Deep links like `/issues?category=Water%20Supply` work directly, and refreshing preserves filters.
5. **Event Bubbling Fix on Upvote (`e.stopPropagation()`):** Allows clicking the upvote button inside a clickable `IssueCard` without opening the detail page.
6. **Honest Security Distinction:** `ProtectedRoute` handles client-side UX, while true authentication and authorization (`bcrypt` + JWT + role middleware) will be enforced on the Express server in Meeting 2.

---

## 8. Verification Results

| Check | Command | Result |
|---|---|---|
| Linter | `npm.cmd run lint` | **0 errors**, 2 harmless Fast Refresh notices (`useAuth` / `useToast` exported beside their providers). All 6 `set-state-in-effect` warnings resolved with `active` cleanup flags & keyed modal form reset. |
| Production Build | `npm.cmd run build` | **Passed in 1.37s** (`dist/index.html`, `dist/assets/index-*.css`, `dist/assets/index-*.js`) |
| Git Release | `main` branch + tag | Merged `develop` → `main` (`--no-ff`) and tagged **`v0.1-meeting1`** |

---

## 9. How to Run & 5-Minute Meeting 1 Demo Script

### Start the App Locally
```powershell
cd C:\Users\Victus\.gemini\antigravity\scratch\civic-issue-platform\frontend
npm.cmd run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

### Demo Accounts
- **Citizen:** `citizen@civicpulse.in` / `password123`
- **Admin:** `admin@civicpulse.in` / `admin123`

### Suggested 5-Minute Presentation Flow for Dec 30
1. **Home (`/`)** — Show hero, live City Pulse stats, 3-step workflow, and category shortcuts.
2. **Explore Issues (`/issues`)** — Click a category from Home (point out URL query param!), filter by status, search a keyword, and sort by *Most Upvoted*.
3. **Login (`/login`)** — Use the **Citizen Demo** button, show role-aware Navbar update.
4. **Report Issue (`/report`)** — Fill form, click the map to drop a pin (or click **Use GPS**), attach an image preview, submit → lands on the new Issue Detail page with map pin & timeline!
5. **Citizen Dashboard (`/dashboard`)** — Show KPI cards, tabs, and the newly submitted issue.
6. **Admin Console (`/admin`)** — Sign in as **Admin Demo**, show **Recharts** Pie & Bar charts, click **Update** on an issue, change status to `Resolved` with a remark & proof photo → show live chart update + timeline on the detail page!
7. **Responsive Check** — Shrink the browser window to mobile width to show the collapsible Navbar drawer, stacked grids, and scrollable tables.

---

## 10. What Comes Next (Meeting 2 & Meeting 3)

### Meeting 2 (Due Jan 5) — Backend & Live Integration
- Initialize Express server inside `backend/` with MVC structure (`routes/`, `controllers/`, `models/`, `middleware/`, `config/`).
- Connect MongoDB Atlas via Mongoose using `User` and `Issue` schemas matching our current mock JSON.
- Implement `bcryptjs` password hashing + JWT auth + `authMiddleware` & `roleMiddleware`.
- Build full REST APIs (`/api/auth/*`, `/api/issues/*`, `/api/admin/*`) with validation & centralized error handling.
- Swap `frontend/src/services/authService.js` and `issueService.js` from `localStorage` to **Axios** calls against the Express backend.

### Meeting 3 (Due Jan 9) — AWS Integration & Deployment
- **Amazon S3:** Upload citizen issue photos & admin resolution proof photos via Multer + AWS SDK v3; store only the S3 URL in MongoDB.
- **Amazon EC2:** Host the Node.js/Express backend using PM2 + Nginx.
- **Optional Bonus:** Amazon SNS email notifications when an admin updates an issue status.
- Deploy frontend (Vercel/Netlify or S3+CloudFront), run full end-to-end testing, finalize `README.md` & AWS docs, tag `v1.0-final`.
