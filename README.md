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

`npm run db:up` starts Postgres 16 with Docker. It needs a filled-in `.env` (`POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`). Without Docker, install PostgreSQL 16 yourself, create the database, and set `DATABASE_URL` in `apps/backend/.env`. `npm run backend:setup` then runs the Medusa migrations and the placeholder seed. Do not commit `.env`.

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

The home hero is five scenes: opening, Ram Niwas, Parvath Buti, Vrindavan Kunj, and Kashi Ghat. The approved stills are in `apps/storefront/public/hero`. The sniff clips are not in the repo yet. The 3D pack is the section below the hero.
