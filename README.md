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

<p align="center">
  <img
    src="https://github.com/user-attachments/assets/12d2f4df-8eb5-4c9f-9add-b82804bbc5ab"
    alt="AX Portfolio full-page preview showing hero section, featured projects grid, stack filters, and contact section"
    width="100%"
  />
</p>

---

## Design Tokens & Visual System

The interface is built around a high-contrast editorial grid with dual light/dark themes, custom SVG architectural schematics per project category, and zero third-party analytics or tracking scripts.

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
