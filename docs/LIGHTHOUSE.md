# Lighthouse mobile

## After the QA round 3 fixes

Mobile preset, `next start`, headless Chrome. Scores are performance / accessibility / best practices / SEO.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| Home `/` | 94 | 100 | 100 | 69 | 3.0 s | 70 ms |
| Products `/products` | 94 | 100 | 100 | 69 | 3.1 s | 50 ms |
| Product `/products/ram-niwas` | 94 | 100 | 100 | 69 | 3.1 s | 50 ms |
| Story `/story` | 94 | 100 | 100 | 69 | 3.1 s | 10 ms |
| Ingredients `/ingredients` | 99 | 100 | 100 | 69 | 2.1 s | 10 ms |

Home desktop (desktop preset): 100 / 100 / 100 / 69, LCP 0.7 s, TBT 0 ms.

The SEO score is 69 because the test run sends `noindex` unless `NEXT_PUBLIC_ALLOW_INDEX=true`.

## After the QA round 2 fixes

Mobile preset, `next start`, headless Chrome. Scores are performance / accessibility / best practices / SEO. CSS glass is the default, and the page is not snapshotted.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| Home `/` | 93 | 100 | 100 | 69 | 3.2 s | 30 ms |
| Products `/products` | 95 | 100 | 100 | 69 | 2.9 s | 60 ms |
| Product `/products/ram-niwas` | 96 | 100 | 100 | 69 | 2.8 s | 60 ms |
| Story `/story` | 96 | 100 | 100 | 69 | 2.8 s | 20 ms |

Home desktop (desktop preset): 100 / 100 / 100 / 69, LCP 0.7 s, TBT 0 ms. The html2canvas long tasks are gone.

The SEO score is 69 because the test run sends `noindex` unless `NEXT_PUBLIC_ALLOW_INDEX=true`.

## After the sniff clips (PR #11)

Mobile preset, `next start`, headless Chrome. Scores are performance / accessibility / best practices / SEO.

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home `/` | 92 | 100 | 100 | 69 |
| Products `/products` | 94 | 100 | 100 | 69 |
| Product `/products/ram-niwas` | 97 | 100 | 100 | 69 |
| Story `/story` | 96 | 100 | 100 | 69 |

Against PR #10 (89, 95, 93, 95), Home rose by 3, the product page by 4, and Story by 1. `/products` fell by 1. The clips are not fetched before the opening still has loaded.

## After liquid glass (PR #10)

Mobile preset, `next start`, headless Chrome. Scores are performance / accessibility / best practices / SEO.

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home `/` | 89 | 100 | 100 | 69 |
| Products `/products` | 95 | 100 | 100 | 69 |
| Product `/products/ram-niwas` | 93 | 100 | 100 | 69 |
| Story `/story` | 95 | 100 | 100 | 69 |

Against the motion pull request (88, 94, 95, 95), Home and `/products` each rose by 1, Story stayed 95, and the product page fell by 2. Mobile uses the CSS glass level, not WebGL.

## After Lenis, GSAP, Vanta fog, and React Bits

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| Home `/` | 88 | 100 | 100 | 69 | 3.0 s | 280 ms |
| Products `/products` | 94 | 100 | 100 | 69 | 3.0 s | 60 ms |
| Product `/products/ram-niwas` | 95 | 100 | 100 | 69 | 2.9 s | 100 ms |
| Story `/story` | 95 | 100 | 100 | 69 | 2.9 s | 30 ms |

Against the post-QA run below, performance dropped on `/products` (98 to 94) and `/products/ram-niwas` (97 to 95). Home stayed 88. Its LCP moved from 2.6 s to 3.0 s. Story was not in that three-page run.

## After the QA fixes, before the motion libraries

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home `/` | 88 | 100 | 100 | 69 | 2.6 s | 380 ms | 0 |
| Products `/products` | 98 | 100 | 100 | 69 | 2.1 s | 100 ms | 0 |
| Product `/products/ram-niwas` | 97 | 100 | 100 | 69 | 2.4 s | 140 ms | 0 |

The SEO score is 69 because the test run sends `noindex` unless `NEXT_PUBLIC_ALLOW_INDEX=true`. The failed audit is `is-crawlable`. Cart and checkout stay `noindex, follow` even when that flag is on.

Frame rate of the 3D pack on a real phone was not measured.
