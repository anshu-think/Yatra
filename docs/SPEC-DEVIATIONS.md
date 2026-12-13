# Spec deviations

1. Home hero is on hold. The first section reads "HERO - PENDING UPDATED SPEC". It has one link, "Start your Yatra", to `/shop`. The arrow is not built. On scene 4 that arrow will read "Explore the collections" and also go to `/shop`. The pack section is second.
2. Catalogue is the four approved collections (Ram Niwas, Parvath Buti, Vrindavan Kunj, Kashi Ghat), not the three ingredient products in the original spec. One placeholder product per collection, two pack sizes.
3. The listing URL is `/products`. `/shop` is a permanent 308 redirect to `/products` and is not in the sitemap. Canonical tags, Open Graph URLs, and JSON-LD breadcrumbs use `/products`.
4. Outside the hero, "Shop Yatra" links to `/products`. That path is permanent: it stays in the sitemap, and it is not renamed or redirected. There is no video section on the site.
5. Approved SEO copy replaces the "{Page} | Yatra Incense (test run)" titles on Home, Ingredients, the four collections, the product template, Cart and Checkout. Other pages still use a PLACEHOLDER title because they are not in that copy.
6. Cart and Checkout are `noindex, follow`, omitted from the sitemap, and not disallowed in robots.txt. Other pages are noindex unless `NEXT_PUBLIC_ALLOW_INDEX=true`.
7. The moodboard cinnamon image is not in the site.
8. The wordmark is the approved logo lockup (outlined Instrument Serif), not live HTML text.
9. npm is used, not yarn. The storefront and backend are installed separately so React versions are not hoisted together. Storefront install needs `legacy-peer-deps` (see `.npmrc`).
10. Docker is not available here. `infra/docker-compose.yml` is still the intended database path. Postgres 16.16 was installed with apt for a local check.
11. Plain CSS tokens are used instead of the starter Tailwind palette.
12. Stripe is documented only. The package is not installed.
