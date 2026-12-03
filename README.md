# Bitlink

Link-in-bio MVP inspired by Linktree. All core features are free — no plans or billing.

## Stack

- **FastAPI** — API (`:8000`)
- **Next.js** — web app (`:3000`)
- **PostgreSQL** — database
- **Docker Compose** — local orchestration

## Quick start (local)

```bash
make build
make up
```

- Web: http://localhost:3000
- API docs: http://localhost:8000/docs

## Production (Railway)

Project **bitlink** on Railway with services:

| Service | Role | URL |
|---------|------|-----|
| `web` | Next.js | https://web-production-0b39d.up.railway.app |
| `bitlink` | FastAPI | https://bitlink-production.up.railway.app |
| `Postgres` | PostgreSQL | private network only |

API docs: https://bitlink-production.up.railway.app/docs

## Make targets

| Target | Description |
|--------|-------------|
| `make build` | Build Docker images |
| `make up` | Start stack + run migrations |
| `make down` | Stop containers |
| `make logs` | Follow logs |
| `make migrate` | Run Alembic migrations |
| `make shell-api` | Shell into API container |
| `make shell-db` | `psql` into Postgres |
| `make test` | Backend tests (SQLite, no Docker; `pip install -r backend/requirements-dev.txt` first) |

## Superuser admin

Panel at `/admin` (superusers only): platform metrics, users, links.

Promote a user from the DB:

```bash
make shell-db
# then:
UPDATE users SET is_superuser = true WHERE email = 'you@example.com';
```

## Emails (Resend)

Set `RESEND_API_KEY`, `EMAIL_FROM` (domain verified in Resend) and optionally `EMAIL_REPLY_TO`.
Without a key, emails are only logged. Every email goes out in the profile's language (EN/ES/PT).

| Email | When |
|-------|------|
| `welcome` | Right after signup |
| `password_reset` | Forgot password |
| `verification_approved` / `verification_rejected` | Superadmin decides on the badge (with the reviewer's note) |
| `identity_alert` | Verified owner has new unseen impersonation alerts (max 1/day) |
| `complete_profile` | Missing photo, bio or first link — from day 1, every 7 days, max 3 |
| `share_link` | Has links but < 50 visits in 14 days: reminder to put the link everywhere (Instagram, TikTok, WhatsApp, web…) — from day 2, every 21 days, max 3 |
| `verification_invite` | Meets badge requirements, hasn't asked — every 30 days, max 2 |
| `add_links` | Only 1–4 links — from day 3, every 14 days, max 4 |
| `weekly_summary` | Visits in the last 7 days — weekly |

The periodic ones run every 6 h inside the API (`LIFECYCLE_EMAILS_ENABLED=true` to turn on), at most one per
user per run, 3 days apart, capped by `LIFECYCLE_MAX_PER_RUN`. Tips respect the opt-out (Settings → Emails,
or the one-click unsubscribe link / `List-Unsubscribe` header). Delivery tracking: create a webhook in Resend → Webhooks pointing to
`{PUBLIC_API_URL}/api/v1/email/webhook/resend` (all `email.*` events) and set `RESEND_WEBHOOK_SECRET` to its signing
secret. Bounces and spam complaints turn off tips for that user. Everything is visible at `/admin/emails`. Superadmin tools:
`GET /api/v1/admin/emails/stats`, `GET /admin/emails/preview/{kind}?lang=es`, `POST /admin/emails/test`
and `POST /admin/emails/lifecycle/run` (`{"dry_run": true}` shows who would get what).

## Features (v1)

- Auth (register / login / refresh / forgot & reset password)
- Public profile at `/{username}` with Open Graph previews
- Unlimited links with reorder, featured, scheduling, thumbnails
- Link types: URL, YouTube/Spotify embeds, contact
- Sections: titled groups of links, reorderable (drag or ↑ ↓), shown as list or grid (`/api/v1/me/sections`, `PUT /me/layout`)
- Media uploads (avatar, thumbnails, backgrounds)
- Themes, fonts & appearance
- Analytics with date ranges, daily chart, countries + CSV export
- Custom QR (colors, avatar logo, PNG/SVG)
- Email + phone capture, GA / Meta pixels, profile/link locks
- Short links on `bitlink.click/{code}` with UTMs, device/geo routing, click stats + QR
- Tip jar (external MP/PayPal/Cafecito URL) + verified badge (admin)
- Custom domain (DNS TXT verify + Host rewrite; SSL via your DNS/host)
- Profile products/offers with external checkout URLs
- Always-visible “Create your Bitlink” CTA on public pages
- Superuser admin area (`/admin`) with referral sources from “Create your Bitlink” CTA
- Public page in EN/ES/PT: per-page language (or the visitor’s), share button, subscribe modal, real `<a href>` links
- Profile SEO: `ProfilePage` JSON-LD, canonical URL, generated OG image, “About this account” text
- Opt-in directory: pages that choose to be listed join the sitemap and cross-link to each other (`/api/v1/public/directory`)
- Signup language becomes the default language of the new public page
