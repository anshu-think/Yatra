# Payments

This test run uses Medusa's built-in manual provider only.

- Provider id: `pp_system_default`
- Registered by `@medusajs/payment` with no extra module config. See `apps/backend/medusa-config.ts`.
- Checkout copy says no payment is taken. There are no card fields and no Stripe package.

## Adding Stripe later

Do not add this until a later phase, and do not put a live key in the repo.

1. Install the provider in `apps/backend` (not done now).
2. In `apps/backend/medusa-config.ts`, add a `modules` entry. The system provider stays registered. Stripe is an extra provider:

```ts
modules: [
  {
    resolve: "@medusajs/medusa/payment",
    options: {
      providers: [
        {
          resolve: "@medusajs/medusa/payment-stripe",
          id: "stripe",
          options: {
            apiKey: process.env.STRIPE_API_KEY,
          },
        },
      ],
    },
  },
],
```

3. Set `STRIPE_API_KEY` and `STRIPE_WEBHOOK_SECRET` in the gitignored `.env`. Both names are in `.env.example` with empty values.
4. Attach the Stripe provider id to the India region only after that package exists.

`STRIPE_API_KEY` must stay empty in this test run.
