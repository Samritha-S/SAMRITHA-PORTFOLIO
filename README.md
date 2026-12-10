# Samritha S — Interactive Personal Archive & Technical Portfolio

A dual-mode personal archive and technical portfolio with an animated transition between the warm, editorial **Unfiltered View** and the dark **Filtered (Tech) View**.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion (`motion/react`)**, **KokonutUI**, and **Bklit UI**.

---

## About This Project

This monorepo contains two decoupled Next.js applications sharing a JSON/Supabase content layer:

- **`apps/web` (Public Portfolio — Port 3000):**
  - **Dual-View Architecture (`ViewContext`):** Visitors start in **Unfiltered View** (warm ivory/sage/forest-green palette, Canva scrapbook collage, personal timeline, interactive hobby cards, and moderated Wall of Little Notes) and can switch seamlessly to **Filtered (Tech) View** (Midnight Navy palette, tech scrapbook collage, engineering milestones, filterable project cards, technology stack, competitions & research, live GitHub/LeetCode telemetry, and resume download). The active mode is persisted in `localStorage`.
  - **Content & API Routes:** Reads initial site content from `/api/content` (backed by Supabase when configured, or `data/portfolio-content.json` and `portfolio-defaults.ts` as local fallbacks). Includes `/api/wall` (visitor notes submission + approved notes feed), `/api/contact` (contact form persistence/validation), and `/api/telemetry` (live GitHub & LeetCode stats with graceful fallback when offline or rate-limited).
  - **Honest Scope Notes:** The contact form and Wall of Little Notes validate inputs, show inline loading/error/empty states, and write to the configured data store (`Supabase` or local JSON fallback); there is no outbound SMTP email server configured in `apps/web` by default.
- **`apps/studio` (Private Admin Studio — Port 3001):**
  - Standalone Next.js app for managing milestones, projects, photos, blog posts, theme settings, and moderating visitor notes submitted to the Wall.

---

## Project Structure

```text
├── apps/
│   ├── web/                     # Public portfolio app (Next.js 16 App Router)
│   │   ├── public/collage/      # Complete Unfiltered & Tech Canva scrapbook PNGs
│   │   └── src/
│   │       ├── app/             # Page, error/404 boundaries, & API routes
│   │       ├── components/
│   │       │   ├── bklit/       # AreaChart, CommitGraph (telemetry visualizations)
│   │       │   ├── filtered/    # Tech View hero, timeline, projects, skills, CP, GitHub, resume
│   │       │   ├── kokonutui/   # Button, ParticleButton, Card, FilterToggle, ConstellationField
│   │       │   ├── shared/      # Navbar, Footer, Blog, PhotoGallery, ContactSection
│   │       │   └── unfiltered/  # Unfiltered hero, timeline, interests, WallSection
│   │       ├── context/         # ViewContext (view state, live content & localStorage sync)
│   │       └── lib/             # Data store, defaults, Supabase client & helpers
│   │
│   └── studio/                  # Private Content Management Studio (Port 3001)
├── data/
│   └── portfolio-content.json   # Local JSON fallback store
├── package.json                 # Monorepo scripts
└── pnpm-workspace.yaml          # PNPM workspace configuration
```

---

## How to Run It

### Prerequisites
- **Node.js 20+**
- **pnpm** (`npm install -g pnpm` if not installed)

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Environment Variables (Optional)
Both apps work out of the box using the local `data/portfolio-content.json` fallback. To enable Supabase persistence, create `apps/web/.env.local` (and `apps/studio/.env.local`) with:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Run Locally
```bash
# Public Portfolio (http://localhost:3000)
pnpm dev

# Private Admin Studio (http://localhost:3001)
pnpm dev:studio
```

### 4. Typecheck, Lint & Production Build
```bash
# Typecheck
pnpm --filter web exec tsc --noEmit
pnpm --filter studio exec tsc --noEmit

# Lint web app
pnpm --filter web exec eslint src/

# Production build (both apps)
pnpm build
```

---

## AI Usage Disclosure

AI coding assistance (Google Antigravity / Gemini) was used during the development of this project for:
- Scaffolding and refactoring React/TypeScript components, Tailwind CSS v4 responsive layouts, and `motion/react` animations.
- Implementing API route fallback handling, loading/empty/error states, and `next/image` asset integration.
- Upgrading workspace dependencies and drafting/updating project documentation.

All portfolio copy, personal stories, project descriptions, design direction, Canva scrapbook collages, and final review decisions were created and curated by Samritha S.
