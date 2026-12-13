# Lighthouse mobile

Current numbers are the run after the QA fixes on `build/pr8-hero`, against `next start` at http://localhost:8000, headless Chrome, mobile preset. Scores are performance / accessibility / best practices / SEO.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home `/` | 88 | 100 | 100 | 69 | 2.6 s | 380 ms | 0 |
| Products `/products` | 98 | 100 | 100 | 69 | 2.1 s | 100 ms | 0 |
| Product `/products/ram-niwas` | 97 | 100 | 100 | 69 | 2.4 s | 140 ms | 0 |

The run before these QA fixes (hero dots at 24px, logo still stretched) was Home 92 / 100 / 96 / 69, `/products` 98 / 100 / 96 / 69, `/products/ram-niwas` 98 / 100 / 96 / 69. Best practices is 100 after the logo aspect-ratio fix. Home performance moved from 92 to 88, and the product page from 98 to 97.

The SEO score is 69 because the test run sends `noindex` unless `NEXT_PUBLIC_ALLOW_INDEX=true`. The failed audit is `is-crawlable`. That is intentional. Cart and checkout stay `noindex, follow` even when that flag is on, and they stay out of the sitemap.

An earlier polish run, before the hero stills, recorded Home 82 / 100 / 100 / 69 (LCP 2.8 s, CLS 0, TBT 560 ms) and 98 / 100 / 100 / 69 on the listing and product page. Those numbers are superseded by the table above.

Frame rate of the 3D pack on a real phone was not measured. This machine's headless Chrome is not that measurement.
