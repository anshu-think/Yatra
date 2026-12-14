# Yatra Incense (test run)

Placeholder shop for a test run. No real products, no real payments, no live keys.

Tagline: Begin your Yatra today.

## Run locally

```bash
nvm use
cp .env.example .env
cp apps/backend/.env.example apps/backend/.env
cp apps/storefront/.env.example apps/storefront/.env.local
npm install --prefix apps/storefront
npm install --prefix apps/backend
npm run db:up
npm run backend:setup
npm run dev
```

Storefront: http://localhost:8000
Medusa: http://localhost:9000 (admin at /app)

`npm run db:up` starts PostgreSQL 16 (image `postgres:16.16-alpine`) with Docker. It needs a filled-in `.env` (`POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`). Without Docker, install PostgreSQL 16 yourself, create the database, and set `DATABASE_URL` in `apps/backend/.env`. `npm run backend:setup` then runs the Medusa migrations and the placeholder seed. Do not commit `.env`.

Development:

```bash
npm run dev
```

That starts the storefront on http://localhost:8000 and Medusa on http://localhost:9000.

Production-style start, after the builds. Medusa’s admin UI is disabled when `NODE_ENV=production`, so `medusa start` does not need an admin build:

```bash
npm run build --prefix apps/storefront
npm run build --prefix apps/backend
npm run start --prefix apps/storefront
npm run start --prefix apps/backend
```

```bash
npm run verify
npm run e2e
```

`npm run verify` typechecks and unit-tests the storefront, then builds it.

## Shop

- Listing: `/products` (filter by Ram Niwas, Parvath Buti, Vrindavan Kunj, Kashi Ghat)
- Product: `/products/[slug]`
- Collection: `/collections/[slug]`
- `/products` is the canonical listing URL. Do not rename it. `/shop` is a 308 redirect to `/products` and is not in the sitemap. Start your Yatra links to `/products` on the opening scene, and to `/products#ram-niwas`, `#parvath-buti`, `#vrindavan-kunj`, and `#kashi-ghat` on the collection scenes. The visible tagline is in the footer only, set in Geist.
- Payments: Medusa manual provider `pp_system_default` only. See `docs/PAYMENTS.md`.

The home hero is five scenes: opening, Ram Niwas, Parvath Buti, Vrindavan Kunj, and Kashi Ghat. The approved stills and sniff clips are in `apps/storefront/public/hero`. The 3D pack is the section below the hero.

## Storefront on Vercel

Hobby preview. In the Vercel project set:

- Root Directory: `apps/storefront`
- Framework preset: Next.js
- Install command: `npm install`
- Build command: `npm run build`
- Node.js 22

No `vercel.json` is required when the root directory is the storefront app. Vercel runs install and build in that directory.

Environment variable names (values stay in the Vercel dashboard, not in git):

- `NEXT_PUBLIC_MEDUSA_BACKEND_URL`
- `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_ALLOW_INDEX`

Leave the Medusa URL and publishable key empty for a catalogue-only preview. The pages still render. Cart and checkout show `Preview: the shop is in demo mode, so ordering is turned off`. The same banner is used when the URL is set but the host cannot be reached. `noindex` and `robots.txt` Disallow stay in place unless `NEXT_PUBLIC_ALLOW_INDEX` is exactly `true`.

## Medusa on a free host

One web service and a Postgres connection string. Redis is not configured, so the cache, event bus and workflow engine stay in memory. That fits a single free instance. Set `NODE_ENV=production` so the admin UI is disabled and `medusa start` does not need an admin build.

```bash
npm install --prefix apps/backend
npm run build --prefix apps/backend
npm run start --prefix apps/backend
```

`apps/backend/Dockerfile` builds that same way. `apps/backend/render.yaml` is a Render blueprint with the variable names and no values.

Environment variable names:

- `DATABASE_URL` (Neon or any Postgres URL; add `sslmode=require`)
- `JWT_SECRET`
- `COOKIE_SECRET`
- `STORE_CORS` (the Vercel storefront origin)
- `ADMIN_CORS`
- `AUTH_CORS`
- `NODE_ENV` (`production`)

`STRIPE_API_KEY` and `STRIPE_WEBHOOK_SECRET` stay empty.
