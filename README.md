# AX Portfolio

Full-stack developer portfolio for Ananthakrishnan, built with React, Tailwind CSS, Express, MongoDB Atlas, and automated GitHub repository synchronization.

## Architecture

- **`client/`** — React + Vite + Tailwind CSS frontend with light/dark highland palette, architectural SVG schematics, project search, stack filtering, pagination, interactive README/architecture drawer, and printable resume modal.
- **`server/`** — Hardened Express 5 + Mongoose REST API (`/`, `/api/health`, `/api/projects`, `/api/projects/sync`) with Helmet, CORS allowlisting, rate limiting, URL/query sanitization, and graceful in-memory seed fallback when `MONGODB_URI` is unavailable.
- **`.github/workflows/sync-projects.yml`** — Scheduled and push-triggered GitHub Actions workflow that fetches public non-fork `Ananth26x` repositories (`README.md`, languages, topics, metadata) and reconciles them with `POST /api/projects/sync`.

## Local Development

### Prerequisites
- Node.js 20+
- Optional: MongoDB Atlas URI (`MONGODB_URI`)

### Setup

1. Install dependencies:
   ```bash
   npm --prefix client install
   npm --prefix server install
   ```
2. Configure environment variables:
   - Copy `server/.env.example` to `server/.env` and set `PORT`, `CLIENT_ORIGIN`, `SYNC_SECRET`, and optionally `MONGODB_URI`.
   - Copy `client/.env.example` to `client/.env` if overriding `VITE_API_URL`.
3. Start development servers from the repository root:
   ```bash
   npm run dev
   ```

## Verification

```bash
node --check server/index.js
npm --prefix client run lint
npm --prefix client run build
```
<img width="1445" height="4902" alt="image" src="https://github.com/user-attachments/assets/12d2f4df-8eb5-4c9f-9add-b82804bbc5ab" />
