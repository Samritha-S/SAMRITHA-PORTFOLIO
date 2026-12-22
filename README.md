<div align="center">

# ✦ Samritha S — Interactive Personal Archive & Technical Portfolio

**Two sides of the same mind. One seamless interface.**

A dual-persona web experience that flips between a warm, editorial **Unscripted** archive and a midnight-navy **Engineered** portfolio — complete with custom per-mode cursors, an interactive audio player, full-bleed horizontal notes pinboard, live telemetry, private geolocation analytics, and a local-only content studio.

[![Live Site](https://img.shields.io/badge/Live-samritha--s.vercel.app-1B3228?style=for-the-badge&logo=vercel&logoColor=F5F0E6)](https://samritha-s.vercel.app)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.4-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres_+_RLS-1C1C1C?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com)
[![Vercel BotID](https://img.shields.io/badge/Vercel-BotID-111111?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/docs/botid)

[Explore Live Site →](https://samritha-s.vercel.app) · [View API Map](#-api-routes) · [Architecture](#-architecture) · [Run Locally](#-run-locally)

</div>

---

## ◈ Dual-Persona Experience

A single centered navbar toggle switches the entire palette, typography mood, layout, and content between two distinct worlds — persisted in `localStorage` and animated smoothly via **Motion (`motion/react`)** + **Lenis**.

<table>
<tr>
<td width="50%" valign="top">

### ✦ Unscripted View *(Personal Archive)*
*Warm ivory, sage, forest green & muted gold — editorial scrapbook aesthetic.*

- **Custom Pixel-Art Sparkle Cursor** — Crisp `36×36px` golden-yellow pixel-art sparkle cursor (`useSyncExternalStore`, SSR-safe, touch-disabled) scoped strictly to Unscripted.
- **Scrapbook Hero & Editorial Pull-Quote** — Layered collage visuals paired with a refined plum/cream/gold quote card and satin-gold scroll ribbon.
- **Personal Journey Timeline** — Date-free story slides reflecting curiosity, aesthetics, and growth.
- **Interests & Little Obsessions** *(7 interactive cards — see below)*
- **Wall of Little Notes** — Full-bleed **2-row horizontal pinboard** that extends rightward infinitely behind the floating **Pin a Note** card (with a soft dissolve edge, hidden bottom scrollbar, snap-proximity, mouse-wheel sideways pan, and arrow controls). Named or anonymous notes publish **instantly** (no approval queue), guarded by a honeypot and **Vercel BotID**, with moderation/deletion in the local Studio.
- **Personal Contact** — Direct reach-out at `samritha.s1106@gmail.com` with validated form persistence.
- **Feature-Flagged Sections (Ready to Launch)** — *The Written Word* (blog) and *Moments & Film Grain* (photo gallery) are backed up behind `src/lib/feature-flags.ts` (`SHOW_WRITTEN_WORD`, `SHOW_PHOTO_GALLERY`) so they can be flipped live once posts and photos are uploaded.

</td>
<td width="50%" valign="top">

### ⌘ Engineered View *(Technical Portfolio)*
*Midnight navy, deep teal & muted gold — engineering focus.*

- **WebGL2 Fluid GlowCursor & Hero Constellations** — Custom `#B49A68` antique-gold fluid light trail with click bursts (`pointer-events: none` full-viewport overlay) paired with subtle drifting constellations (`ConstellationField`) in the Engineered hero background.
- **Tech Journey Timeline** — Chronological milestones from `2025` to `PRESENT` (first Python builds → ML/research → hackathons → full-stack AI products → DSA & DevOps).
- **Work Experience** — Founder's Office Internship at Imagivite Technology.
- **15 Original GitHub Projects** — Default **Featured** tab spotlights 6 standout builds (*KHATA*, *Saans*, *RippleGuard*, *FlawScope*, *Utsav Planner*, *StadiumPulse*), with tabs for **GenAI & Web**, **Data & ML**, and **All Projects**.
- **GitHub-Verified Technology Stack & Semester 4 Coursework** — 6 accurately populated categories (*Languages*, *Frontend & Mobile*, *Backend & APIs*, *AI & Data*, *Databases & Cloud*, *Tools & Workflow*) alongside 5 core Sem 4 courses.
- **7 Achievements & Research** — Hackathon wins & finalist finishes (including *Zayathon*, *CodeWars v3.0*, *Pixel Era*, *PromptWars Virtual*, *India Runs on Voice 2026*) plus sole-authored *ICSHI 2026* research abstract.
- **Live GitHub & LeetCode Telemetry** — Real-time stats rendered with custom **Bklit UI** `AreaChart` and `CommitGraph` components, with graceful offline fallbacks.
- **Resume & Tech Contact** — Built-in PDF viewer/download (`/Samritha_S_Resume.pdf`) and contact channel (`samritha.25cse@sonatech.ac.in`).

</td>
</tr>
</table>

---

## ♫ What Visitors Can Play With

Inside **Interests & Little Obsessions**, every card is built to be tapped, flipped, or clicked:

| Card | Interaction | Details |
| :--- | :--- | :--- |
| **Songs on Infinite Loop** | Play, pause, ±5s seek, scrub waveform, prev/next, **tap card to flip** | 9 pinned iTunes India 30s previews with smooth volume fade-out/fade-in crossfades, auto-advance, and a 3D flip revealing song & artist metadata. Automatically skips tracks without an active preview. |
| **Quoting Movies By Heart** | Click to cycle quotes & flip card | **39 shuffled dialogues** across *Marvel*, *The Vampire Diaries*, *The Hunger Games*, and *The Maze Runner* — with dynamic per-character color-coded badges (e.g., blue for Cap, slate/dark for Damon Salvatore) and a cycling front preview. |
| **Mint Chocolate Chip** | Interactive bite counter | Tactile scoop card tracking bites out of the dessert. |
| **Wandering Without a Map** | Step counter | Interactive walk counter celebrating aimless exploring. |
| **Petting Every Dog I See** | Pat counter | Clickable counter for universal dog-appreciation law. |
| **Written in Ink & Moonlight** | Left-hinged page turn | Mini verse notebook with animated `rotateY` page-turning (`1/3` indicator). |
| **Travelling & Postcards From the Future** | Card stack navigation | Overlapping physical postcard deck to flip through. |
| **Wall of Little Notes** | Submit a note & scroll sideways | Instant publishing (named or anonymous) onto a full-bleed 2-row horizontal pinboard with soft fade behind the floating form, hidden scrollbar, wheel pan, and arrow buttons. Guarded by honeypot + Vercel BotID; deletable via local Studio. |

---

## ⚙ Under the Hood

### Private Visitor Analytics (`/admin/visitors`)
A lightweight, privacy-respecting analytics dashboard matching the portfolio's aesthetic:
- Captures Vercel edge geolocation headers server-side (`x-vercel-ip-city`, `x-vercel-ip-country-region`, `x-vercel-ip-country`), referrer/source, and device/browser/OS type.
- Generates a **non-reversible salted HMAC-SHA256 `visitor_hash`** to estimate unique visitors — no raw IPs, names, emails, or PII are ever stored. *(City-level IP geolocation is approximate and affected by VPNs/network routing.)*
- Stores events in `public.visitor_events` with **Row Level Security (RLS) enabled and zero public policies**.
- Uses Supabase's modern **`SUPABASE_SECRET_KEY` (`sb_secret_...`)** server-side only — never falling back to a legacy `service_role` JWT — paired with a `createSecretKeyFetch` wrapper for `@supabase/supabase-js@2.119.2` so PostgREST receives `apikey` without leaking an invalid Bearer header. Normalizes `SUPABASE_URL` via `new URL(raw).origin`.
- Protected with HMAC-signed `HttpOnly` session cookies, password-gated `/admin/login`, `robots: { index: false, follow: false }`, and range filters (`24h`, `7d`, `30d`, `All Time`).

### Bot Protection (`Vercel BotID`)
- Client instrumentation (`apps/web/src/instrumentation-client.ts`) paired with server-side `checkBotId()` verification on `POST /api/wall` and `POST /api/contact`.

### Local-Only Content Studio (`apps/studio` — Port `3001`)
- Runs strictly locally for the site owner to manage `site_settings`, `projects`, `milestones`, `posts`, `photos`, `portfolio_content`, moderate/delete `wall_notes`, and upload images via Cloudinary — pushing changes directly to Supabase so the live site stays in sync without exposing an admin CMS publicly.

### Stack Snapshot
`Next.js 16 (App Router)` · `React 19` · `TypeScript` · `Tailwind CSS v4` · `Motion` & `Framer Motion` · `Lenis` · `Swiper` · `Lucide Icons` · `canvas-confetti` · `KokonutUI` · `Bklit UI` · `Supabase` · `Cloudinary` · `Vercel Analytics` · `Vercel BotID`

---

## ⟐ Architecture

```mermaid
flowchart LR
  Visitor["Visitor Browser"] -->|UI + LocalStorage Mode| Web["apps/web (Next.js 16 · Vercel)"]
  Web -->|Geo Headers| Track["POST /api/track"]
  Web -->|BotID + Honeypot| PublicAPI["/api/wall · /api/contact"]
  Web --> Media["/api/music · /api/telemetry"]
  Media --> External["iTunes IN · GitHub · LeetCode"]
  Track -->|sb_secret_ key + RLS| Supabase[("Supabase Postgres")]
  PublicAPI --> Supabase
  Web -->|GET /api/content| Supabase
  Studio["apps/studio (Localhost :3001)"] -->|Admin Sync| Supabase
  Studio -->|Media Upload| Cloudinary["Cloudinary"]
  Owner["Owner Browser"] -->|Signed HttpOnly Cookie| Admin["/admin/visitors"]
  Admin -->|/api/admin/visitors| Supabase
```

---

## ⌘ API Routes (`apps/web`)

| Route | Auth / Guard | Purpose |
| :--- | :--- | :--- |
| `GET /api/content` | Public | Loads portfolio content from Supabase (`site_settings`, `projects`, `milestones`, `posts`, `photos`, `portfolio_content`) with local JSON/defaults fallback |
| `GET / POST /api/wall` | `POST`: BotID + honeypot | Fetches live notes feed and publishes new notes immediately (no approval queue) |
| `POST /api/contact` | BotID + validation | Validates and persists contact form submissions *(no outbound SMTP server configured by default)* |
| `GET /api/music` | Public (cached) | Looks up 9 pinned iTunes India track IDs and returns verified 30s preview URLs & artwork |
| `GET /api/telemetry` | Public | Fetches live GitHub & LeetCode stats with graceful fallback when offline or rate-limited |
| `POST /api/track` | Server geo headers | Logs anonymized visit event (city/region/country, referrer, device, salted HMAC hash) |
| `POST /api/admin/auth/login` | Password | Validates `ADMIN_PASSWORD` and issues signed `HttpOnly` session cookie |
| `POST /api/admin/auth/logout` | Session | Clears admin session cookie |
| `GET /api/admin/visitors` | Signed session | Returns aggregated visitor stats, breakdowns, and recent activity filtered by time range |

---

## ⊞ Project Structure

```text
├── apps/
│   ├── web/                          # Public portfolio & private /admin/visitors (Port 3000)
│   │   ├── public/
│   │   │   ├── collage/              # Unscripted & Engineered scrapbook collage assets
│   │   │   ├── cursors/              # Custom pixel-art sparkle cursor asset
│   │   │   └── Samritha_S_Resume.pdf # Embedded & downloadable resume
│   │   └── src/
│   │       ├── app/
│   │       │   ├── admin/            # Protected /admin/login & /admin/visitors dashboard
│   │       │   ├── api/              # Content, wall, contact, music, telemetry, track & admin APIs
│   │       │   └── page.tsx          # Dual-persona entry point
│   │       ├── components/
│   │       │   ├── admin/            # Visitors dashboard & tracker client
│   │       │   ├── bklit/            # AreaChart & CommitGraph telemetry visualizations
│   │       │   ├── filtered/         # Engineered hero, constellations, GlowCursor, experience, 15 projects, skills, CP, resume
│   │       │   ├── kokonutui/        # Buttons, cards, FilterToggle, ConstellationField
│   │       │   ├── shared/           # Centered 3-col Navbar, Footer, Contact, backed-up Blog & Gallery
│   │       │   └── unfiltered/       # Unscripted hero/quote, SparkleCursor, ribbon, timeline, 7 cards, horizontal Wall
│   │       ├── context/              # ViewContext (mode state, live content & localStorage sync)
│   │       ├── instrumentation-client.ts  # Vercel BotID client initialization
│   │       └── lib/                  # Feature flags, defaults, admin auth, Supabase secret client, analytics
│   │
│   └── studio/                       # Local-only Content Management Studio (Port 3001)
├── data/
│   └── portfolio-content.json        # Local JSON fallback store
├── supabase/
│   └── visitor_events.sql            # RLS-locked migration for public.visitor_events
├── package.json                      # Monorepo scripts
└── pnpm-workspace.yaml               # PNPM workspace config
```

---

## ⚿ Environment Variables

Both apps fall back gracefully to local defaults for public browsing. Never commit `.env.local` files or secret values.

### `apps/web/.env.local`
```env
# Public Supabase client (content & wall fallback)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Server-only Private Visitor Analytics (never exposed to browser)
SUPABASE_URL=                 # Optional override; normalized to origin
SUPABASE_SECRET_KEY=          # Modern sb_secret_... key (RLS-safe, server-only)
ADMIN_PASSWORD=               # Password for /admin/login
ANALYTICS_SECRET=             # Optional salt for HMAC visitor_hash
ADMIN_SESSION_SECRET=         # Optional secret for signing session cookies
```

### `apps/studio/.env.local` *(local-only)*
```env
STUDIO_PASSWORD=
SUPABASE_URL=
SUPABASE_SERVICE_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### Database Setup
Run [`supabase/visitor_events.sql`](./supabase/visitor_events.sql) in your Supabase SQL Editor to create `public.visitor_events` with RLS enabled and zero public policies. Studio/web sync also supports `site_settings`, `projects`, `milestones`, `posts`, `photos`, `wall_notes`, and `portfolio_content`.

---

## ▸ Run Locally

### Prerequisites
- **Node.js 20+**
- **pnpm** (`npm install -g pnpm`)

```bash
# 1. Install dependencies
pnpm install

# 2. Run public portfolio (http://localhost:3000)
pnpm dev

# 3. Run private local admin studio (http://localhost:3001)
pnpm dev:studio
```

### Typecheck, Lint & Build
```bash
pnpm --filter web exec tsc --noEmit
pnpm --filter studio exec tsc --noEmit
pnpm --filter web exec eslint src/
pnpm build
```

---

## ◈ AI Usage Disclosure

AI coding assistance (Google Antigravity / Gemini) was used during development for:
- Scaffolding and refactoring React/TypeScript components, Tailwind CSS v4 responsive layouts, and `motion/react` animations.
- Implementing API routes, Supabase integration, fallback/error handling, BotID checks, and private analytics plumbing.
- Auditing repository setup and drafting documentation.

All portfolio copy, personal stories, project selections, visual direction, scrapbook collages, and final product decisions were created and curated by **Samritha S**.

<div align="center">
  <sub>Made with curiosity, late-night playlists, and far too many movie quotes · <a href="https://samritha-s.vercel.app">samritha-s.vercel.app</a></sub>
</div>
