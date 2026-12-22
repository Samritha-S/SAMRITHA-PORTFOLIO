# `apps/web` — Public Portfolio & Private Analytics

Public-facing Next.js 16 (App Router) application powering **[samritha-s.vercel.app](https://samritha-s.vercel.app)** — the dual-persona **Unscripted** archive and **Engineered** technical portfolio for Samritha S.

See the root [README.md](../../README.md) for the full feature showcase, architecture diagram, environment variables, database setup, and AI usage disclosure.

## Routes

| Path | Description |
| :--- | :--- |
| `/` | Dual-mode portfolio (**Unscripted** personal archive + **Engineered** technical portfolio) |
| `/admin/login` | Password-gated login for private visitor analytics (`noindex`) |
| `/admin/visitors` | Protected geolocation & traffic analytics dashboard (`noindex`) |
| `/api/content` | Portfolio content loader (Supabase + local JSON/defaults fallback) |
| `/api/wall` | Instant Wall of Little Notes (`POST` guarded by BotID + honeypot) |
| `/api/contact` | Contact form persistence & validation (`POST` guarded by BotID) |
| `/api/music` | 9 pinned iTunes India 30s track previews & artwork |
| `/api/telemetry` | Live GitHub & LeetCode telemetry with offline fallback |
| `/api/track` | Server-side anonymized visit collector using Vercel geo headers |
| `/api/admin/auth/login` | Issues signed `HttpOnly` admin session cookie |
| `/api/admin/auth/logout` | Clears admin session cookie |
| `/api/admin/visitors` | Authenticated analytics aggregation endpoint |

## Quick Run (from repo root)

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) (or visit the live deployment at [https://samritha-s.vercel.app](https://samritha-s.vercel.app)).
