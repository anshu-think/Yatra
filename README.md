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

`npm run db:up` needs Docker and a filled-in `.env`. This environment did not have a Docker daemon. Postgres 16.16 was started locally to check the database tools. Do not commit `.env`.

```bash
npm run verify
npm run e2e
```

`npm run verify` typechecks and unit-tests the storefront, then builds it.

## Shop

- Listing: `/products` (filter by Ram Niwas, Parvath Buti, Vrindavan Kunj, Kashi Ghat)
- Product: `/products/[slug]`
- Collection: `/collections/[slug]`
- `/products` is the canonical listing URL. Do not rename it. `/shop` is a 308 redirect to `/products` and is not in the sitemap. Start your Yatra links to `/shop`. The visible tagline is in the footer only.
- Payments: Medusa manual provider `pp_system_default` only. See `docs/PAYMENTS.md`.

The home hero is a labelled placeholder: HERO - PENDING UPDATED SPEC. The pack section is the second section.
