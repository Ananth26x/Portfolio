<div align="center">
  <h1>AX PORTFOLIO</h1>
  <p>
    Self-updating full-stack developer portfolio backed by an Express 5 REST API, MongoDB Atlas persistence, and scheduled GitHub repository reconciliation.
  </p>
  <p>
    <a href="https://ananth26x.onrender.com"><strong>Live Site</strong></a> ·
    <a href="https://github.com/Ananth26x/Portfolio/actions"><strong>Sync Pipeline</strong></a> ·
    <a href="https://github.com/Ananth26x"><strong>GitHub (@Ananth26x)</strong></a>
  </p>
</div>

---

## Preview

![AX Portfolio full-page preview showing hero section, featured projects grid, stack filters, and contact section](https://github.com/user-attachments/assets/12d2f4df-8eb5-4c9f-9add-b82804bbc5ab)

---

## Features

- **Automated GitHub Sync:** Reconciles public, non-fork repositories under `@Ananth26x` into MongoDB via GitHub Actions on push, schedule, or manual dispatch—removing stale entries automatically.
- **Resilient Offline Fallback:** Serves curated fallback projects immediately when `MONGODB_URI` is omitted or the API is unreachable.
- **Interactive Project Exploration:** Real-time keyword search across titles, summaries, and tags, multi-language stack filtering with live counts, and paginated or full-grid layouts.
- **Markdown & Architecture Drawer:** Renders synced `README.md` documentation immediately and falls back to the GitHub REST README API (`Accept: application/vnd.github.raw+json`) to resolve default branches dynamically.
- **Print-Ready Resume Modal:** Built-in `@media print` resume view with one-click PDF export and honeypot-guarded contact actions.
- **Hardened Express 5 API:** Strict Helmet security headers, `CLIENT_ORIGIN` CORS allowlisting, HTTP method filtering, tiered rate limiting, `256kb` payload limits, `crypto.timingSafeEqual` secret verification, and recursive NoSQL operator stripping.
- **Zero Trackers:** No cookies, third-party analytics, or fingerprinting scripts.

---

## Design Tokens & Visual System

The interface uses a high-contrast editorial grid with dual light/dark themes and custom SVG architectural schematics per project category.

| Token | Value / Specification | Role |
| :--- | :--- | :--- |
| **Display & Headings** | `Space Grotesk` / `Syne` | Hero typography, project card titles, drawer headers |
| **Body & UI Copy** | `Plus Jakarta Sans` / `Inter` | Project summaries, filter controls, modal content |
| **Technical Metadata** | `JetBrains Mono` | Stack badges, timestamps, API status, endpoint labels |
| **Light Surface / Ink** | `#F6F5F0` / `#141413` | Warm stone canvas with high-contrast charcoal typography |
| **Dark Surface / Ink** | `#0D0E10` / `#ECEBE6` | Deep obsidian canvas with muted borders (`#23252A`) |
| **Accent** | `#D95D39` / `#3B82F6` | Active stack filters, interactive states, primary CTAs |

---

## System Architecture

```text
GitHub Repositories (@Ananth26x)
        │
        ▼  (Scheduled & push-triggered GitHub Actions)
POST /api/projects/sync  ──►  Express 5 + Helmet + Rate Limiter
                                      │
                                      ▼
                              MongoDB Atlas (Mongoose)
                                      │
                                      ▼  (GET /api/projects)
                         React 19 + Vite + Tailwind Client
```

---

## Repository Layout

```text
Portfolio/
├── .github/workflows/
│   └── sync-projects.yml      # Scheduled & push-triggered GitHub -> API sync job
├── client/
│   ├── index.html             # Font preconnects & strict referrer metadata
│   ├── package.json           # Frontend scripts (dev, build, lint, preview)
│   └── src/
│       ├── components/        # ProjectCard, ProjectSchematic, ReadmeDrawer, ResumeModal
│       ├── data/              # Fallback project definitions & profile data
│       ├── lib/               # Safe Markdown renderer & URI scheme sanitizer
│       ├── App.jsx            # Main layout, search/filter state & contact trap
│       ├── index.css          # Theme variables & print stylesheet
│       └── main.jsx           # React root mount
├── server/
│   ├── data/                  # In-memory fallback seed dataset
│   ├── lib/                   # Timing-safe secret auth & recursive input sanitizer
│   ├── models/                # Mongoose Project schema & indexes
│   ├── app.js                 # Express 5 middleware, security headers & routes
│   ├── db.js                  # MongoDB connection lifecycle helper
│   ├── index.js               # HTTP server bootstrap
│   └── package.json           # Backend scripts (start, dev)
├── package.json               # Root concurrent runner scripts
└── README.md
```

---

## Installation & Local Setup

### 1. Prerequisites
- **Node.js** `20.x` or newer (`node -v`)
- **npm** `10.x` or newer (`npm -v`)
- **Git**
- **Optional:** A MongoDB Atlas cluster or local MongoDB instance (if omitted, the API runs in seed-fallback mode automatically)

### 2. Clone the Repository

```bash
git clone https://github.com/Ananth26x/Portfolio.git
cd Portfolio
```

### 3. Install Dependencies
Install root, frontend (`client/`), and backend (`server/`) packages:

```bash
npm install
npm --prefix client install
npm --prefix server install
```

### 4. Configure Environment Variables

Create `.env` files from the provided examples:

```bash
# Linux / macOS / Git Bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

```powershell
# Windows PowerShell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

#### Backend Variables (`server/.env`)

| Variable | Required | Example | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | No | `5000` | HTTP port Express listens on |
| `NODE_ENV` | No | `development` | Set to `production` to suppress stack traces in error responses |
| `CLIENT_ORIGIN` | Yes | `http://localhost:5173` | Comma-separated list of allowed CORS origins |
| `SYNC_SECRET` | Yes | `<64-char-hex-secret>` | Shared secret verified via `crypto.timingSafeEqual` on sync writes |
| `MONGODB_URI` | No | `mongodb+srv://<user>:<pass>@<cluster>/<db>` | MongoDB connection string; falls back to seed data if empty |

Generate a strong `SYNC_SECRET` locally:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

#### Frontend Variables (`client/.env`)

| Variable | Required | Example | Description |
| :--- | :--- | :--- | :--- |
| `VITE_API_URL` | No | `http://localhost:5000` | Base URL of the Express API (`GET /api/projects`) |

### 5. Run Locally

Start both the Express API (`http://localhost:5000`) and the Vite dev server (`http://localhost:5173`) concurrently from the root directory:

```bash
npm run dev
```

Or run each service in its own terminal:

```bash
# Terminal 1 — Backend API
npm --prefix server run dev

# Terminal 2 — Frontend Client
npm --prefix client run dev
```

---

## API Reference

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Returns service metadata and available endpoint paths |
| `GET` | `/api/health` | Public | Returns server status, database connection state, and project count |
| `GET` | `/api/projects` | Public | Returns sanitized, sorted project objects (from MongoDB or seed fallback) |
| `POST` | `/api/projects/sync` | `x-sync-secret` | Upserts synced repositories and deletes stale entries missing from payload |

### Example Health Check

```bash
curl http://localhost:5000/api/health
```

### Example Manual Sync Request

```bash
curl -X POST http://localhost:5000/api/projects/sync \
  -H "Content-Type: application/json" \
  -H "x-sync-secret: YOUR_SYNC_SECRET" \
  -d '{"projects": []}'
```

---

## Automated GitHub Actions Sync

The workflow in `.github/workflows/sync-projects.yml` keeps the portfolio database synchronized with `@Ananth26x` repositories automatically.

### Required Repository Secrets
Add these under **Settings -> Secrets and variables -> Actions**:

| Secret | Value |
| :--- | :--- |
| `PORTFOLIO_API_URL` | Deployed backend base URL (e.g., `https://ax-portfolio-api.onrender.com`) |
| `SYNC_SECRET` | Exact same secret configured in `server/.env` / Render environment variables |

### Triggers
- **Push to `main`:** Syncs immediately when `.github/workflows/sync-projects.yml` or `README.md` changes.
- **Schedule:** Runs automatically on cron (`0 */6 * * *`).
- **Manual Dispatch:** Trigger anytime from **Actions -> Sync Portfolio Projects -> Run workflow**.

---

## Production Deployment

1. **Backend (`server/`):**
   - Deploy as a Node Web Service with Root Directory `server`, Build Command `npm install`, and Start Command `node index.js`.
   - Set `NODE_ENV=production`, `CLIENT_ORIGIN=https://ananth26x.onrender.com`, `SYNC_SECRET`, and `MONGODB_URI`.
2. **Frontend (`client/`):**
   - Deploy as a Static Site with Root Directory `client`, Build Command `npm install && npm run build`, and Publish Directory `dist`.
   - Set `VITE_API_URL` to your deployed backend URL.

---

## Verification & Quality Checks

```bash
# Validate server syntax
node --check server/index.js
node --check server/app.js

# Run frontend linter (oxlint)
npm --prefix client run lint

# Build production frontend bundle
npm --prefix client run build
```
