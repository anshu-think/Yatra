# Lighthouse mobile

Run on 13 Dec 2026 against `next start` at http://localhost:8000, headless Chrome, mobile preset. Home also used SwiftShader flags. Scores are 0 to 100.

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home `/` | 82 | 100 | 100 | 69 |
| Products `/products` | 98 | 100 | 100 | 69 |
| Product `/products/ram-niwas` | 98 | 100 | 100 | 69 |

Home vitals from the same run: LCP 2.8 s, CLS 0, total blocking time 560 ms.

The SEO score is 69 because the test run sends `noindex` unless `NEXT_PUBLIC_ALLOW_INDEX=true`. The failed audit is `is-crawlable`. That is intentional. Cart and checkout stay `noindex, follow` even when that flag is on, and they stay out of the sitemap.

No horizontal overflow was measured at 360, 390, 768 or 1280 on Home, products, a product page, story, checkout, FAQ or legal.

Frame rate of the 3D pack on a real phone was not measured. This machine's headless Chrome is not that measurement.
