# BorderPayHub — Fullstack App
Next.js 14 + Prisma + Postgres + Caddy + Docker Compose

## Deploy
1) Copy `.env.example` to `.env` and edit values
2) Edit `Caddyfile` (domain/email)
3) `docker compose up -d --build`

- App: https://your-domain/
- Login: /login  (use ADMIN_EMAIL / ADMIN_PASSWORD)
- Dashboard: /dashboard
- SEO: /api/sitemap  /api/rss
- CMP: set NEXT_PUBLIC_COOKIEYES_ID to auto-load CookieYes
