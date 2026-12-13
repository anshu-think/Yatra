# Decisions

## Versions checked in this environment

- Node v22.24.0. `@medusajs/medusa@2.23.2` engines: `>=22.22.0`. The dtc-starter backend package also asks for `>=22.23.4`. `.nvmrc` is `22.24.0`. Root engines are `>=22.23.4` so both floors are met.
- Next.js stays on the starter pin **15.3.9**. React **19.0.5**. Confirmed from `medusajs/nextjs-starter-medusa` `package.json` (`next` exact, `react` exact, `typescript` `^5.3.2`, `packageManager` yarn 4.12). This repo uses npm and TypeScript 5.6.3 (still 5.x).
- `@medusajs/js-sdk` 2.23.2.
- Vitest 5.1.2 needs a direct `vite` dependency; it was added.
- Postgres image tag in compose: `postgres:16.16-alpine`, matching the apt package PostgreSQL 16.16 used locally. Docker itself was not available, so the image was not pulled.
- Redis is not referenced by `medusa-config.ts`. It is an optional compose profile, off by default.

## INR amounts

Medusa 2 stores prices in major units. A live store API call after the seed returned `calculated_amount` **100** with `currency_code` `inr` for the Ram Niwas pack of 20, and **50** for PLACEHOLDER Standard delivery. The completed test order total was **150** INR (100 + 50). That is rupees, not paise. `formatInr` does not divide by 100.

## Payment provider

`pp_system_default` is always registered by `@medusajs/payment` 2.23.2. No Stripe provider is configured.

## Package manager

npm only. Not yarn, not pnpm. Workspaces were not used because the backend starter and the storefront pin different React lines.
