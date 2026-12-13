# Yatra Incense: build spec for the Cursor cloud coding agent

> **TEST RUN. No real client. All products, prices, copy, policies and claims on the site are PLACEHOLDERS.**
> Spec version 1.0, written 14 Dec 2026, about 12:20 AM IST, by Web Build Orchestrator for Anshuman Gupta.
> Status: file only. No repo, agent, hosting, domain, payment account or purchase exists yet. This spec is the input a cloud agent will build from after Anshuman separately approves the launch.
> Companion: `build-plan.md` (route, methods, alternatives, risks). Where this spec and the plan differ, **this spec wins** (it records Anshuman's decisions of 14 Dec 2026).

Anything marked **(to confirm)** is a proposal the agent must implement as written but must list in the PR description under "To confirm", so Anshuman can change it. Do not invent facts, prices, certifications, testimonials or product claims. If this spec is silent or unclear on something, do the simplest thing that follows the rules below, and list it in the PR under "Open questions". Do not guess silently.

---

## 0. How the agent must work (M29 working rules, plus hard rules)

Read this section first. Re-read it at the start of every PR (every PR is a new conversation).

### 0.1 Hard rules (never break; a PR that breaks one is rejected)
1. **Never merge to main.** Never push to main. Work only on the branch named for the PR. Open the PR and stop. Only Anshuman merges, and only with his explicit approval.
2. **No secrets in the repo.** No keys, tokens, passwords, cookies or client logins in code, docs, tests, seed data, screenshots or commit history. Use `.env.example` files with empty values or obviously fake local-only placeholders. Real `.env` files are git-ignored. Do not ask anyone for credentials. If something seems to need one, stop and list it under "Open questions".
3. **No paid services.** No paid hosting, domain, subscription, plan, API, SaaS or AI generation. No live payment keys. Payments are Medusa's built-in manual/system payment provider by default; a payment gateway's sandbox/test mode only if Anshuman later approves it. Do not create accounts anywhere.
4. **Local or dev/test only.** Medusa and Postgres run locally (docker-compose) or in a dev/test environment. Do not deploy, publish, point a DNS record, or create a hosted preview. A free dev preview is "to confirm" and is **not** part of this spec.
5. **Label placeholders.** Every product, price, ingredient list, policy, review, story fact and image that is not real is visibly marked PLACEHOLDER (see section 5.2). Never write copy that looks real and is not. No invented testimonials, reviews, certifications, lab results, awards, origin stories or production facts.
6. **Claims rules** (section 5.3) apply to every string in the repo, including alt text, meta text, seed data, test names, the 3D pack label art and poster images.
7. **Do not contact anyone.** The site sends no email, SMS or message. Forms must not send anything (section 8.6).
8. **Do not generate media with AI.** No image, video or 3D generation. The only imagery is the attached moodboard tile (section 3.4), code-drawn graphics, and posters rendered from the 3D scene by script.
9. **Do not add dependencies lightly.** Prefer the libraries named in section 2. Every added dependency is listed in the PR description with its licence (open-source licences only) and why.
10. **Do not edit or remove this spec.** Put corrections in `docs/SPEC-DEVIATIONS.md` and in the PR description.

### 0.2 Method rules the agent follows (approved by Anshuman, 14 Dec 2026)
- **M22 (main method):** start each piece from an existing, working solution that is about 80% of the way there, then tweak it until it does what the spec says. Record it (section 11.1, rule R-M22-2).
- **M29 (coding-agent working rules):** study the visual style first; start a new conversation per PR. See section 11.2.
- **M27 (small effects only):** hover and reveal effects, one at a time, see section 11.3. Never used for the 3D pack.
- **Spec constraints:** M15, M16, M17, M19, M12, M02, M03 (section 11).
- **Cursor only.** No Antigravity, no Claude Design, no Lovable.

### 0.3 Working loop for each PR
1. Open `docs/DESIGN.md`, the token files and existing components; write the "style study" note (R-M29-1).
2. Create the branch named in section 14 for this PR.
3. Do the tasks one change at a time (R-M27-1). Commit small, with clear messages.
4. Run `npm run verify` (section 13.4) until green. Fix failures; do not weaken a check to pass it.
5. Take the screenshots listed for the PR (Playwright, section 13.3).
6. Open the PR using the template in section 15. Stop. Do not merge. Do not start the next PR until told.

---

## 1. Goal and test-run status

**Goal.** Build a working staging version of the Yatra Incense e-commerce website: 12 pages, a headless shop (Medusa + Next.js) running locally in test mode, and a large 3D incense pack that opens in real time (WebGL) as the visitor scrolls, with fallbacks for mobile, reduced motion, WebGL failure and slow networks.

**Status.** TEST RUN for Anshuman's own delivery workflow. There is no real client, no real products, no real money, no launch. Success is: a reviewable pull-request series that a QA bot and Anshuman can run locally, click through, and check against this spec.

**Primary visitor goal (M23):** buy a product. Every page has one goal (section 7).

**Out of scope (do not build):** accounts, login, order tracking pages, lab-report page, blog, subscriptions, loyalty, marketplace feeds, multi-language, multi-currency, multiple regions, real payments, real email, real analytics, real hosting, SEO beyond basic meta, any marketing or lead-generation work.

### 1.1 Decisions of 14 Dec 2026 (final unless Anshuman changes them)
| # | Decision |
|---|---|
| 1 | The brief is approved. This is a TEST RUN with no real client. |
| 2 | 12 pages per the approved brief; Legal is one page. No account pages. No lab-report page. |
| 3 | Repo: a new private GitHub repo under @anshu-think. Branches and PRs only; never merged to main by the agent. |
| 4 | Cursor only; no Antigravity. |
| 5 | Methods: M22 main; M29 coding-agent working rules; M27 only for small hover and reveal effects. M15, M16, M17, M19, M12, M02, M03 are spec constraints. |
| 6 | 3D pack scroll-open follows its own spec (section 9): real-time WebGL (R3F/three.js), procedural pack first, scroll timeline, fallbacks for mobile, prefers-reduced-motion, WebGL failure, slow networks. |
| 7 | Shop: open-source Medusa (current stable, to confirm) with a Next.js storefront. Medusa and its Postgres run locally or in dev/test only. Payments: sandbox/test mode only, or Medusa's manual/system payment provider. No live keys. No secrets in the repo. |
| 8 | Content: clearly labelled PLACEHOLDER product data, prices and copy. Region India, currency INR. The ₹ symbol renders in Geist. English only. |
| 9 | Brand: Palette A #F4ECDD / #2B1D14 / #9A4F12. Instrument Serif (Regular and Italic only, no faux bold) and Geist variable, converted to WOFF2 in the repo. Journey theme only on the story page. |
| 10 | Visual direction: the cinnamon bark moodboard tile (warm cream, soft side light, one hero ingredient). |
| 11 | No paid hosting, domains, subscriptions or live payments. Preview is local or a free dev preview only (to confirm). |

---

## 2. Stack and repository

### 2.1 Versions (all to confirm; pin exact versions in the lockfile and list them in PR 1)
Checked on the box on 14 Dec 2026 with `npm view`. Compatibility between these was **not** tested; PR 1 must prove it by building.
| Item | Proposed | Source of the number |
|---|---|---|
| Node.js | >= 22.22.0 (pin in `.nvmrc` and `engines`) | `@medusajs/medusa` 2.23.2 declares engines node >=22.22.0 |
| Medusa | `@medusajs/medusa` **2.23.2** (npm "latest" tag on 14 Dec 2026; a 2.24.0 preview tag also exists: do not use previews) | npm registry |
| Medusa JS SDK | `@medusajs/js-sdk` 2.23.2 (match the Medusa version exactly) | npm registry |
| Storefront starter | `medusajs/nextjs-starter-medusa` (its main-branch package.json pins Next.js 15.3.9, React 19.0.5, Tailwind 3, TypeScript ^5.3.2, yarn 4.12) | GitHub raw file read 14 Dec 2026 |
| Next.js | Keep the starter's pinned **15.3.9** unless PR 1 proves a newer one builds. (npm "latest" is 16.5.1; upgrading is optional and only after PR 5.) | npm registry |
| React / React DOM | the starter's pinned 19.0.5 (React 19 is required by React Three Fiber 9) | starter package.json |
| three | 0.187.0 (npm latest) | npm registry |
| @react-three/fiber | 9.8.2 | npm registry |
| @react-three/drei | 10.7.9 | npm registry |
| @types/three | 0.187.0 (match three) | npm registry |
| TypeScript | ^5.x as in the starter. (npm "latest" reports 7.0.2; not verified against Next or Medusa, so do not use it.) | starter; npm registry |
| Tests | Vitest (unit), Playwright (browser, screenshots). npm latest: vitest 5.1.2, @playwright/test 1.66.0 | npm registry |
| WOFF2 conversion | Python `fonttools` + `brotli`, or the npm package `wawoff2` 2.0.1 (agent picks one; record it) | npm registry |
| Postgres | A current stable major, as a docker image tag pinned in compose (to confirm) | n/a |
| Package manager | **npm with workspaces** (to confirm). The starter uses yarn 4; either is acceptable if PR 1 records the choice in `docs/DECISIONS.md` and uses one only. | n/a |

Medusa licence: the Medusa repo is MIT except files named in its ENTERPRISE-LICENSE.md (read on 14 Dec 2026). Do not use any Enterprise-licensed package. If an Enterprise or paid Medusa Cloud feature is needed, stop and list it under "Open questions".

### 2.2 Repository
- GitHub repo: a **new private** repo under `@anshu-think`. Proposed name: `yatra-incense-site` (to confirm; also to confirm whether @anshu-think is a user or an organisation). **Anshuman creates the repo and grants the agent access by invite.** The agent does not create repos, change visibility or settings.
- Anshuman creates `main` with an initial commit containing only `README.md` and `.gitignore` (so PRs have a base). Branch protection on main (require PR, no force-push) is recommended, to confirm; it is his setting.
- Branches: see section 14. Each PR is opened against the branch named there. Stacked PRs (PR 2 targets PR 1's branch, and so on) so every diff is reviewable while nothing reaches main.

### 2.3 Structure (monorepo)
```
yatra-incense-site/
  README.md                 how to run everything locally; test-run banner; links to docs
  .nvmrc  .gitignore  .editorconfig  .env.example (root, for compose)
  package.json              npm workspaces: apps/*
  infra/
    docker-compose.yml      Postgres (and optional Redis profile). No secrets: variables come from .env
  apps/
    backend/                Medusa v2 app (from create-medusa-app, M22 80% solution)
      src/ (modules, scripts/seed.ts: placeholder India/INR data), medusa-config.ts
      .env.example
    storefront/             Next.js storefront (from medusajs/nextjs-starter-medusa, M22 80% solution)
      src/app/ ...          routes (section 7)
      src/styles/           tokens.css, typography.css, grid.css, utilities
      src/components/ui/    Button, Price, Placeholder, Card, Field, Accordion, ...
      src/components/pack/  3D pack (section 9)
      src/components/journey/   story-page-only theme (section 7, page 9)
      src/content/          placeholder copy as typed data, each entry flagged placeholder
      src/lib/              medusa client, format-price, innerRadius(), pack timeline
      public/fonts/         WOFF2 + OFL licence texts (section 6.2)
      public/images/        the moodboard tile as WebP/AVIF, posters from the 3D scene
      .env.example
  brand/                    source files as supplied (TTF fonts, OFL texts, moodboard tile), see section 3
  docs/
    SPEC.md                 copy of this spec, unchanged
    DESIGN.md               tokens, type, spacing, components (kept current)
    DECISIONS.md            version pins and choices made
    SPEC-DEVIATIONS.md      anything that differs from the spec, and why
    PLACEHOLDERS.md         every placeholder item and where it lives
    pr-screenshots/prN/     screenshots per PR (WebP, kept small)
  scripts/                  verify scripts (section 13.4), fonts build, poster render
  .github/pull_request_template.md   (section 15)
```

### 2.4 Local run (target commands, to be created in PR 1 and documented in README)
```
nvm use
cp .env.example .env ; cp apps/backend/.env.example apps/backend/.env ; cp apps/storefront/.env.example apps/storefront/.env.local
(edit the local copies; never commit them)
npm install
npm run db:up           # docker compose up -d postgres
npm run backend:setup   # migrate, create the local admin user from local env vars, seed placeholder data, write the publishable key into apps/storefront/.env.local
npm run dev             # backend on :9000 (admin at :9000/app), storefront on :8000
npm run verify          # lint + typecheck + unit + style checks + build (section 13.4)
npm run e2e             # Playwright (section 13.3)
```
- Ports follow the Medusa and starter defaults (backend 9000, storefront 8000). If a default differs in the versions used, record the real ports in README.
- `.env.example` lists variable **names** only, with empty values or clearly fake local-only values. Variables to list (names): `DATABASE_URL`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `JWT_SECRET`, `COOKIE_SECRET`, `STORE_CORS`, `ADMIN_CORS`, `AUTH_CORS`, `MEDUSA_ADMIN_EMAIL`, `MEDUSA_ADMIN_PASSWORD`, `NEXT_PUBLIC_MEDUSA_BACKEND_URL`, `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`, `NEXT_PUBLIC_DEFAULT_REGION`. The setup script generates random local values for the secrets and writes them only to git-ignored files. The compose file reads the Postgres password from `.env` with no default (`:?` required-variable syntax), so no password is ever committed.
- Redis is optional (Medusa dev works with its in-memory fallbacks; to confirm for the chosen version). Put it behind a compose profile, off by default.
- `infra/docker-compose.yml` binds Postgres to 127.0.0.1 only.
- CI (GitHub Actions) is optional and **to confirm** (free-tier minutes on a private repo; no paid runners). If added, it runs `npm run verify` only. Do not add any deployment workflow.

---

## 3. Brand files supplied to the agent

The agent is given these files (attached with the task, then committed under `brand/`). Paths are on the box where Anshuman's bots keep them.
| File | Box path | Size (bytes) | Use |
|---|---|---|---|
| Instrument Serif Regular (TTF) | /workspace/yatra-brand/fonts/InstrumentSerif-Regular.ttf | 70,012 | headline font, weight 400 |
| Instrument Serif Italic (TTF) | /workspace/yatra-brand/fonts/InstrumentSerif-Italic.ttf | 71,592 | emphasis, weight 400 italic |
| Geist variable (TTF, wght axis 100 to 900) | /workspace/yatra-brand/fonts/Geist-VariableFont_wght.ttf | 169,056 | body, UI, prices, the ₹ symbol |
| OFL licence, Instrument Serif | /workspace/yatra-brand/fonts/OFL-InstrumentSerif.txt | 4,405 | keep with the WOFF2 files |
| OFL licence, Geist | /workspace/yatra-brand/fonts/OFL-Geist.txt | 4,387 | keep with the WOFF2 files |
| Moodboard tile 05, cinnamon bark (PNG, 1024 x 1024) | /workspace/yatra-brand/moodboard/tile_05_cinnamon_bark.png | 1,245,416 | visual direction reference and one placeholder image (3.4) |

### 3.1 What I verified about the fonts (opened on 14 Dec 2026)
- Instrument Serif has only Regular and Italic, both weight 400. **No bold exists.**
- Instrument Serif has **no ₹ glyph (U+20B9)**. Geist has it. Euro, pound and dollar signs exist in both.
- Neither font has Devanagari glyphs (not needed; English only).
- Neither OFL file declares a Reserved Font Name. Converting TTF to WOFF2 without renaming or subsetting is a format change only (to confirm with a quick read of the OFL by Anshuman if he wants).

### 3.2 WOFF2 conversion (PR 1)
- Source TTFs live in `brand/fonts/`. A script `scripts/fonts-build.*` converts them to `apps/storefront/public/fonts/*.woff2`. Commit the generated WOFF2 files (so the build needs no tool) and the script.
- Do not rename the fonts. Do not subset in PR 1 (optional later optimisation, to confirm). Copy both OFL texts next to the WOFF2 files.
- Variable Geist stays variable (one file, weight axis kept).
- Acceptance: the three WOFF2 files exist; each loads in Chromium (Playwright test checks `document.fonts` reports them loaded); total WOFF2 size is smaller than the TTF total (310,660 bytes) (checkable).

### 3.3 Moodboard files: what exists, and what the agent may use
Found by searching `/workspace/05-WebDev/clients/yatra-incense/` and `/workspace/yatra-brand/`. Nothing is in the client folder. The moodboard is under `/workspace/yatra-brand/moodboard/`:
| File | Size (bytes) | Origin (from the brand groundwork file) | Agent may use? |
|---|---|---|---|
| tile_05_cinnamon_bark.png | 1,245,416 | Generated with Higgsfield on 13 Dec 2026 (3 credits for the 4 generated tiles, by Design Expert) | **Yes. This is the locked visual direction and the only supplied image.** Provenance is AI-generated, so treat as test-run placeholder imagery (licence and reuse for a real launch: to confirm). |
| tile_06_rose_petals.png, tile_07_temple_flowers.png, tile_08_hand_rolling.png | 1,195,113 / 1,210,099 / 1,472,203 | Generated with Higgsfield | No. Not supplied. Not the locked direction (busier). |
| tile_01_sandalwood.jpg, tile_02_agarwood_oud.jpg, tile_03_resin_drop.jpg, tile_04_clove.jpg | 75,913 / 212,076 / 41,436 / 170,054 | Pinterest pins of third-party images | **No. Never put them in the site.** Third-party copyright; internal references only. Not supplied. |
| moodboard_contact_sheet.png | 2,447,131 | Made with code | Optional context only. Not needed. |

### 3.4 Visual direction (locked by Anshuman, 14 Dec 2026): from `tile_05_cinnamon_bark.png`
I looked at the tile. It shows three rolled cinnamon quills stacked on a warm cream-tan ground, lit by soft side light from the upper left, with gentle leaf-shadow gradients and a soft cast shadow, shallow depth, no props, no text. Apply this as follows (checkable by review of screenshots):
- **Ground:** warm cream. Page background is #F4ECDD. (Measured on the tile: its background reads about #DEBD9F to #F7D5B6, warmer and peachier than #F4ECDD. Do not recolour the image to match. Show it in a rounded frame, section 6.8, and let the page colour stay #F4ECDD. If the contrast between the image and page looks off, list it under "To confirm".)
- **Light:** soft side light with gentle cast shadows. In the 3D scene: one soft key light from the upper left (about 45 degrees), a low-intensity fill, soft contact shadow under the pack. No hard shadows, no glossy highlights, no coloured lights.
- **Composition:** a single hero subject per view, minimal or no props, generous empty space. Do not clutter product or section imagery. The 3D pack is the one hero object on Home.
- **Materials in 3D:** matte paper and card, a hint of grain at most, no glass, no metal, no shine.
- **Not the direction:** cool white or grey grounds; busy still-life; multiple competing objects.

---

## 4. Region, currency, locale
- One Medusa region: **India**, country code `in`, currency **INR**. One sales channel. English (en-IN) only; `<html lang="en-IN">`. No language switcher, no currency switcher, no region switcher.
- The storefront must not show a country-code segment to the visitor if it can be avoided: the URLs in section 7 have no `/in` prefix (rewrite internally to the single region). If the starter's prefix routing makes that costly, keep `/in/...` and record it in `docs/SPEC-DEVIATIONS.md` (to confirm).
- Price display: `₹` followed by the amount, Indian digit grouping (en-IN, e.g. ₹1,299), whole rupees unless a placeholder price needs paise. All prices render through one `<Price>` component (section 6.7). **Before writing price code, check how Medusa `2.23.2` stores INR amounts (rupees vs paise) and write the answer in `docs/DECISIONS.md`** (to confirm; do not assume).
- Tax: no tax logic is built. Show "PLACEHOLDER: tax handling to confirm" next to totals. Shipping: one placeholder flat-rate option.

---

## 5. Content rules

### 5.1 Placeholder data (seed it; keep it in `apps/backend/src/scripts/seed.ts` and `apps/storefront/src/content/`)
All names, prices, dimensions and copy below are **invented placeholders for the test run**. They are not real products. Anshuman has not supplied any product data.
| Handle | Title (visible text starts with "PLACEHOLDER") | Variants | Price (INR, PLACEHOLDER) | Short description (PLACEHOLDER) |
|---|---|---|---|---|
| placeholder-cinnamon-bark | PLACEHOLDER Cinnamon Bark incense | "Pack of 20 (placeholder)", "Pack of 50 (placeholder)" | ₹100, ₹200 | "PLACEHOLDER copy. A single-ingredient story built around cinnamon bark. Real description to confirm." |
| placeholder-sandalwood | PLACEHOLDER Sandalwood incense | "Pack of 20 (placeholder)", "Pack of 50 (placeholder)" | ₹200, ₹300 | "PLACEHOLDER copy. Real description to confirm." |
| placeholder-rose-petal | PLACEHOLDER Rose Petal incense | "Pack of 20 (placeholder)" | ₹300 | "PLACEHOLDER copy. Real description to confirm." |
- The ingredient nouns are the approved brand nouns (cinnamon bark, sandalwood, rose petals). They are placeholders for the product's identity; **the real formulation is unknown (to confirm)** and no ingredient list may be presented as real.
- Round placeholder prices (₹100/200/300) are chosen on purpose so nobody mistakes them for real prices.
- SKUs: `PLACEHOLDER-001` and so on. Inventory: a placeholder stock location "PLACEHOLDER warehouse", stock set high enough that nothing sells out (to confirm: Medusa inventory settings).
- Pack placeholder dimensions for the 3D model: **220 mm long x 48 mm wide x 48 mm high** (PLACEHOLDER; real dielines to confirm). See section 9.
- One placeholder shipping option: "PLACEHOLDER Standard delivery", flat ₹50 (to confirm), India only. One shipping profile.
- Product images: no photography exists. Product cards and PDP use a **poster rendered from the 3D pack** with that product's placeholder label (section 9.8). No AI-generated or stock product photos.
- Reviews/testimonials: **none exist**. Show a clearly labelled "PLACEHOLDER: no real reviews yet" component. Never write fake quotes, names, star ratings or counts.

### 5.2 How placeholders are labelled (checkable)
- A global strip at the top of every page: "TEST RUN: placeholder content. No real products, no real payments." (a `<TestRunBanner/>`, in the layout, not dismissible).
- A `<Placeholder>` wrapper component for every block of copy that is not final. It renders the content with `data-placeholder="true"` and a small visible "Placeholder" tag (outline pill, accent text on neutral; section 6.7). Product titles, prices and variant names carry the word PLACEHOLDER in their text as listed above.
- `docs/PLACEHOLDERS.md` lists every placeholder item and file. Keep it current (script check: every `data-placeholder` source file is listed).
- Every page has `<meta name="robots" content="noindex,nofollow">`, and `robots.txt` disallows all. (A test site must not be indexed.)
- Tests: (a) every page contains the banner; (b) every page has at least one `[data-placeholder]`; (c) the string "PLACEHOLDER" appears in each product title and each seeded price label.

### 5.3 Claims rules (from the approved brief; applies to every string)
Never write, anywhere in the repo (copy, alt text, meta, seed data, aria-labels, tests, comments that ship, 3D label art, posters):
non-toxic, toxin-free, "safe to breathe", "no harmful chemicals", smokeless, "zero" benzene / PAHs / formaldehyde / PM2.5, "cleaner air", healthier, "good for asthma", any lung or health benefit, "natural" or "eco-friendly" used on their own, "certified" or any seal without a named, real certifier, the BIS Standard Mark, "meets IS 19412:2025", IFRA conformity wording, any "X% less smoke", any test result or number, any "free of" claim.
Allowed: "Burn in a ventilated room." and a plain ingredient list **only when real** (here it is placeholder, so it is labelled).
- Automated check `scripts/check-claims.mjs`: a case-insensitive scan of `apps/**` source, content, seed data and docs under `docs/pr-screenshots` excluded, against the phrase list above (the list lives in the script and in docs/DESIGN.md). It fails `npm run verify` on any hit. The script itself, docs/SPEC.md and docs/DESIGN.md (which must quote the phrases to forbid them) are exempt.

---

## 6. Design system

Source of truth in code: `apps/storefront/src/styles/tokens.css`. Mirror it in `docs/DESIGN.md`. Use CSS custom properties; Tailwind (as in the starter) may be used **only** through a theme that reads these tokens (the starter's default Tailwind palette and the Medusa UI preset colours must not leak into the UI). If Tailwind makes the rules below hard to enforce, plain CSS modules are acceptable (record in DECISIONS.md).

### 6.1 Colour tokens (M19; Palette A "Sandalwood & Resin")
| Token | Value | Role |
|---|---|---|
| `--neutral` | #F4ECDD | 60%: page background; text on dark sections |
| `--secondary` | #2B1D14 | 30%: all text on light backgrounds; dark sections, cards, header or footer surfaces |
| `--accent` | #9A4F12 | 10%: buttons and CTAs; focus ring on light backgrounds; the Placeholder tag |
Also define the RGB triplets (`--neutral-rgb: 244 236 221`, `--secondary-rgb: 43 29 20`, `--accent-rgb: 154 79 18`) so opacity variants are made with alpha, not new colours.
Contrast, computed with the WCAG relative-luminance formula on 14 Dec 2026 (re-verified by the check script):
| Pair | Ratio | Rule |
|---|---|---|
| #2B1D14 on #F4ECDD | 13.88:1 | body text OK |
| #2B1D14 at 87% on #F4ECDD | 9.63:1 | OK |
| #2B1D14 at 70% on #F4ECDD | 5.61:1 | OK for all text sizes |
| #2B1D14 at 60% on #F4ECDD | 4.12:1 | **large text only** (>= 24px, 3:1 needed); fails 4.5:1 for small text |
| #2B1D14 at 50% on #F4ECDD | 3.08:1 | borders of inputs and other UI boundaries only (3:1) |
| #F4ECDD on #2B1D14 | 13.88:1 | text on dark sections OK |
| #F4ECDD at 70% on #2B1D14 | 7.46:1 | OK |
| #F4ECDD on #9A4F12 | 5.11:1 | button label OK |
| #9A4F12 on #F4ECDD | 5.11:1 | accent text OK on light |
| #9A4F12 on #2B1D14 | **2.72:1 FAIL** | **never put accent on secondary, and never put secondary on accent** |
| #9A4F12 at 70% on #F4ECDD | 2.95:1 FAIL | do not use accent at reduced opacity for text |
Other rules:
- On dark (#2B1D14) sections, primary buttons are inverted: neutral fill with secondary text. (Accent fill on dark fails contrast with its surroundings.)
- No error red, success green or any other colour. Errors: accent-coloured text plus an icon plus the words ("Error: ...") on light backgrounds; on dark sections use neutral text plus icon. Success: secondary text plus icon. Never colour alone.
- Hairlines and decorative borders may use secondary at 15% to 30% opacity (decorative only). Borders of form fields use secondary at **50%** (3.08:1).
- Page background: flat #F4ECDD. (A very light tonal gradient from neutral toward accent at up to 6% opacity is allowed behind the 3D stage, section 9.)

### 6.2 Fonts
- `@font-face` for `"Instrument Serif"` weight 400 normal, `"Instrument Serif"` weight 400 italic, and `"Geist"` with `font-weight: 100 900`; all `font-display: swap`; WOFF2 from `/fonts/`; preload the Instrument Serif Regular and the Geist file used above the fold.
- Global: `font-synthesis: none` so no browser ever fakes bold or italic. **No `font-weight` above 400 may be applied to any element using Instrument Serif.** (Checkable: a Playwright test walks the DOM of every page, reads computed `font-family` and `font-weight`, and fails if a serif headline has weight > 400. A source scan also fails on `<strong>`, `<b>` or `font-weight: bold|600|700` inside Instrument Serif rules; `<strong>` inside body copy must be styled as Geist 600.)
- Font stacks: headlines `"Instrument Serif", "Geist", Georgia, serif` (so a missing glyph falls to Geist before a system font); body and UI `"Geist", system-ui, sans-serif`.
- Instrument Serif: headings (H1 to H4 at least), pull quotes, the wordmark. It is a display face; do not use it below 1.25rem. Italic Instrument Serif: emphasis inside a headline, never body text.
- Geist: body, navigation, labels, buttons, forms, prices, table text, captions. Allowed weights: **400 body, 500 labels and navigation, 600 buttons and small headings**. No 700 to 900.
- **₹ rule:** every price is rendered by `<Price>`, which sets `font-family: "Geist"` explicitly (and `font-variant-numeric: tabular-nums`). Test: every element whose text contains "₹" has computed font-family starting with Geist. Never put ₹ inside a serif heading's own text node; if a price must sit inside a heading, wrap the price in the Price component.
- Hierarchy without bold, in order of use: size on the scale, italic (serif), Geist weight 500 or 600 for labels, and the text opacity levels (R-M12).

### 6.3 Type scale (M15; see section 11 for the quoted method)
Base 16px = 1rem. Ratio 1.25. Values in rem (exact):
| Style | Step | rem | px at 16 | Font | Weight | Letter-spacing (spec choice) | Line-height (spec choice) |
|---|---|---|---|---|---|---|---|
| Body (paragraph) | 0 | 1 | 16 | Geist | 400 | normal (default) | 1.5 |
| H6 | 1 | 1.25 | 20 | Instrument Serif | 400 | 0 | 1.35 |
| H5 | 2 | 1.5625 | 25 | Instrument Serif | 400 | -0.005em | 1.3 |
| H4 | 3 | 1.953125 | 31.25 | Instrument Serif | 400 | -0.01em | 1.25 |
| H3 | 4 | 2.44140625 | 39.06 | Instrument Serif | 400 | -0.015em | 1.2 |
| H2 | 5 | 3.0517578125 | 48.83 | Instrument Serif | 400 | -0.02em | 1.15 |
| H1 | 6 | 3.814697265625 | 61.04 | Instrument Serif | 400 | -0.02em | 1.1 |
| Small (captions, legal, tags) | -1 | 0.8 | 12.8 | Geist | 400 or 500 | normal | 1.5 |
- The method gives sizes up the scale (H6 20, H5 25) and says body letter-spacing stays default, headings tighten as they get bigger, paragraph line-height about 150%, headings a little tighter. **The exact heading letter-spacing and line-height numbers above, and the one "Small" step below base, are spec choices, not from the method** (the method gives none). List them under "To confirm".
- Responsive: do not invent new sizes on mobile. On narrow screens, use a **lower step** of the same scale for a given heading (for example a hero headline uses the H2 step on mobile and the H1 step on desktop). The mapping lives in tokens.
- All `font-size` declarations use rem tokens (`--step-0` to `--step-6`, `--step--1`). No px font sizes.

### 6.4 Spacing (M17)
Tokens `--space-1` = 8px (0.5rem), `--space-2` 16, `--space-3` 24, `--space-4` 32, `--space-5` 40, `--space-6` 48, `--space-7` 56, `--space-8` 64, `--space-9` 72, `--space-10` 80, then 96, 128. Every margin, padding, gap, inset and stack spacing is one of these tokens (or 0, auto, or a percentage or viewport unit for layout). Control heights: buttons and inputs 48px (spec choice). Section vertical padding: 64px (mobile) and 96px (desktop) (spec choice).

### 6.5 Grid and breakpoints (M16)
| Device | Width (spec choice, to confirm) | Columns | Gutter | Side margin |
|---|---|---|---|---|
| Mobile | 0 to 767px | **4** | 16px | 16px |
| Tablet | 768 to 1199px | **8** | 24px | 32px |
| Desktop | 1200px and up | **12** | 24px | 48px, content max-width 1280px centred |
A shared `<Container>` and `<Grid>` (CSS grid with the column counts above) is the only way to lay out page sections. Column spans are declared per breakpoint. A dev-only overlay (`?grid=1`, disabled in production builds) draws the columns for review.

### 6.6 Radius (M02)
Tokens (spec choices, to confirm with Design): card radius `--radius-card` = 24px; control (button, input) own radius `--radius-control` = 16px; media frame radius = card radius. Nested rounded elements use `innerRadius(outer, border, padding, own)` (a small utility in `src/lib`, mirrored as a CSS custom-property pattern) per R-M02. Pills (the Placeholder tag) are fully rounded and exempt because they do not sit nested at a fixed distance (list as an exception in DESIGN.md).

### 6.7 Components (each in `src/components/ui/`; each has a Vitest or Playwright check and a story-like demo on `/lab/ui`, dev only)
| Component | Rules |
|---|---|
| `Button` | Primary: accent fill, neutral label (5.11:1), Geist 600, 48px high, radius control. Secondary: transparent, 1px secondary border at 50%, secondary label. Inverted (on dark): neutral fill, secondary label. Hover: see M27 section. Focus: 2px outline offset 2px, accent on light, neutral on dark. Disabled: aria-disabled, label at 70% opacity (not lower: 60% fails 4.5:1 for small text) plus a text reason where useful; never colour alone. |
| `Link` | Secondary colour, underlined, 87% to 100% opacity. Hover removes opacity change (no colour change). Not accent (accent is for buttons/CTAs). |
| `Price` | Geist, tabular figures, ₹, en-IN grouping. Accepts amount, shows "PLACEHOLDER" tag via context when product is placeholder. |
| `Placeholder` | Wrapper plus tag (see 5.2). |
| `TestRunBanner` | Global strip (see 5.2). Secondary fill, neutral text. |
| `ProductCard` | Card radius, poster image, title (serif H5), price, "Add to bag" is on PDP only; card goes to PDP. |
| `Field` (input, select, textarea) | 48px, secondary 50% border, label above (Geist 500), helper and error text lines, visible focus. |
| `Accordion` | Native button + region, keyboard operable, FAQ. |
| `QuantityStepper`, `CartLine`, `Summary` | Commerce (section 8). |
| `SectionHeader` | Optional eyebrow (Geist 500, small step), H2, lead paragraph (70% or 87% opacity). |
| `MediaFrame` | Image in card-radius frame, intrinsic width/height set (no layout shift). |
| `Header` / `Footer` | Header: wordmark (Instrument Serif text "Yatra", placeholder; no logo yet), nav links (the five listed in 7.0), cart icon with count, a persistent "Shop" CTA button (M23). Footer: links to Shipping and returns, FAQ and Contact, Legal, Ingredients, Burning and safety, Our story; test-run notice. |
The wordmark is plain text for now. The logo is still at sketch stage (15 SVG sketches under `/workspace/yatra-brand/sketches/`; none chosen). Do not use a sketch as the logo.

### 6.8 Imagery
- Only the cinnamon bark tile exists as a photographic image. Convert it to WebP (and optionally AVIF) with a width set of 640, 1024 (source is 1024px; never upscale) and store under `public/images/`. Keep the original PNG only in `brand/`. Use it **once on Home** (ingredient spotlight) and **once on Ingredients** (cinnamon bark entry), in a `MediaFrame`, with descriptive alt text that makes no claims (for example "Three rolled cinnamon bark quills on a warm cream background (placeholder image)").
- Other ingredient entries on Ingredients and elsewhere are typographic (no image): follows "one hero ingredient".
- Posters from the 3D scene (section 9.8) are the product images.
- Every image has intrinsic dimensions, `alt`, and lazy loading below the fold. The hero poster is the LCP image: `fetchpriority="high"`, not lazy.

---

## 7. Pages (12), mapped to the approved brief

### 7.0 Route table and navigation
| # | Page | Route | Brief sitemap item | Single goal (M23) |
|---|---|---|---|---|
| 1 | Home | `/` | Home | Start shopping (buy) |
| 2 | Shop | `/shop` | Shop (all products) | Choose a product |
| 3 | Product detail | `/shop/[handle]` | Product detail (template) | Add to bag |
| 4 | Cart | `/cart` | Cart | Go to checkout |
| 5 | Checkout | `/checkout` | Checkout | Place the (test) order |
| 6 | Order confirmation | `/order/[id]/confirmed` (starter's path may be kept) | Order confirmation | Confirm; continue shopping |
| 7 | Ingredients and how it is made | `/ingredients` | Ingredients and how it is made | Understand, then shop |
| 8 | Burning and safety guidance | `/burning-and-safety` | Burning and safety guidance | Burn safely, then shop |
| 9 | Our story / The journey | `/story` | Our story / The journey | Feel the brand, then shop |
| 10 | FAQ and Contact | `/faq-contact` | FAQ and Contact | Get an answer (placeholder form) |
| 11 | Shipping and returns | `/shipping-returns` | Shipping and returns | Know the terms, then shop |
| 12 | Legal (Privacy, Terms, Refund policy as three sections) | `/legal` | Legal | Read the (placeholder) policies |
Not pages and not counted: the 404 page, the contact API stub, `robots.txt`, and dev-only `/lab/*` routes (excluded from production builds). **Not built: account, login, order tracking, lab report.**
- Header nav (desktop and mobile menu): Shop, Ingredients, Burning and safety, Our story, FAQ and Contact; cart link with count; a persistent **Shop** CTA button (M23: a CTA in the navigation). Footer: Shipping and returns, Legal, and the nav links.
- Every page: `<title>` "{Page} | Yatra Incense (test run)", a unique placeholder meta description (no claims), one `<h1>`, skip link, landmarks (`header`, `nav`, `main`, `footer`), test-run banner, noindex.
- M23 on every page: one goal (table above); a CTA in the nav (always) and at least one CTA in the page body; long pages repeat the CTA at section ends (the method's "one about every two or 3 seconds as a user scrolls" has an unverified unit in methods.md: do **not** invent a frequency; use "at the end of each major section").

### 7.1 Page content (all copy is PLACEHOLDER; wrap in `<Placeholder>`; no claims; sample strings may be used as is)
**1. Home** (goal: start shopping)
1. PackStage hero (section 9): H1 "PLACEHOLDER: A pack made to be opened." Four scroll captions (9.5). Persistent CTA "Shop the range" (→ /shop). Static fallback per 9.7.
2. Intro: SectionHeader + two short paragraphs, "PLACEHOLDER: what Yatra is. Real brand copy to confirm."
3. Featured products: the 3 placeholder products as ProductCards; CTA "View all products" (→ /shop).
4. Ingredient spotlight: MediaFrame with the cinnamon tile (left) and text (right): "PLACEHOLDER: Cinnamon bark. One ingredient, shown plainly." CTA "Shop cinnamon bark" (→ its PDP).
5. Reviews: the "PLACEHOLDER: no real reviews yet" component (M23 trust slot; nothing invented).
6. Closing band (dark section, inverted button): H2 "PLACEHOLDER: Ready when you are." CTA "Shop the range".
**2. Shop**: H1 "Shop"; the grid of 3 ProductCards (4/8/12-column grid: 1 per row on mobile, 2 on tablet, 3 on desktop); count line; no filters or sorting (3 products). Placeholder note about product data.
**3. Product detail**: breadcrumb; left: PackViewer (9.9); right: H1 product title, Price, variant radio group, QuantityStepper, **Add to bag** (primary), short description, Accordion (Ingredients "PLACEHOLDER, real list to confirm"; How to burn: "Burn in a ventilated room."; Delivery: placeholder pointer to the Shipping page); the "no real reviews yet" component. Related: the other two products. Out-of-stock state exists in code (not triggered by seed).
**4. Cart**: lines (poster, title, variant, QuantityStepper, line total, Remove with a 5-second Undo (M03 item 8, section 11.7)), summary (subtotal, shipping "calculated at checkout", total, "PLACEHOLDER: tax handling to confirm"), CTA "Checkout". Empty state: message plus CTA "Shop the range".
**5. Checkout**: one page, five steps in order, each editable once complete: Contact (email) | Shipping address (full name, phone, address line 1, line 2 optional, city, state from a fixed list, 6-digit PIN code, country fixed to India) | Delivery (the one placeholder option) | Payment | Review and "Place test order". Side summary. Payment step shows "Test mode: no payment is taken." Validation per 8.5. No account creation, no "save my details", no marketing opt-in.
**6. Order confirmation**: H1 "Test order placed"; order number (Medusa display id), items, totals, address, delivery option; the notice "No payment was taken and no email was sent. This is a test order."; CTA "Continue shopping".
**7. Ingredients and how it is made**: H1; intro (placeholder: formulation unknown, real list to confirm); ingredient entries for cinnamon bark (with the cinnamon tile in a MediaFrame), sandalwood, rose petal (typographic cards: name in serif H4, one placeholder line each); "How it is made" as 3 numbered placeholder steps labelled "PLACEHOLDER process: to confirm"; a note box "Ingredient claims appear here only when documented (to confirm)" (no absence claims); CTA "Shop".
**8. Burning and safety guidance**: H1; the line "Burn in a ventilated room." as the first and most prominent item; then a placeholder checklist (use a non-flammable holder; keep away from children and pets; never leave burning unattended; extinguish fully), each labelled PLACEHOLDER, "client to review" (not verified for this product); CTA "Shop".
**9. Our story / The journey** (the only page with the journey theme):
- Journey theme (only here): a vertical route line (1.5px accent line on neutral, with a dashed stretch) connecting 5 stop markers (circle nodes, accent outline, neutral fill, number in Geist 500). On desktop stops alternate left/right across the 12-column grid; on tablet and mobile they stack on one side of the line. Each stop: eyebrow "Stop N", H4 title, a short placeholder paragraph. Stops (placeholder titles; real process to confirm): "PLACEHOLDER Stop 1: Gathering", "Stop 2: Preparing", "Stop 3: Rolling", "Stop 4: Resting", "Stop 5: Arriving". The route line draws progressively as the user scrolls (a small M27 reveal; reduced-motion: line fully drawn, no animation).
- Rest of the page: H1, intro placeholder, closing CTA band "Shop the range".
- **Isolation rule (checkable):** all journey code is under `src/components/journey/` and is imported **only** by `src/app/story/page.tsx`; a script (`scripts/check-journey-isolation.mjs`) fails `verify` otherwise. No journey motif (route line, stop markers) in header, footer or other pages.
**10. FAQ and Contact**: H1; Accordion with 6 PLACEHOLDER Q&As (ordering, delivery, returns, packaging, "where can I learn more", contact) with no claims; Contact form (section 8.6); contact details shown as "PLACEHOLDER: contact@example.invalid" (reserved address; not a real mailbox).
**11. Shipping and returns**: H1; Delivery (India only; placeholder flat-rate ₹50; delivery times "to confirm"), Returns (placeholder), Refunds pointer (link to Legal, section refunds); CTA "Shop".
**12. Legal**: H1; a table of contents with anchors; three sections with ids `privacy`, `terms`, `refunds`; each reads "PLACEHOLDER: not legal text. The client's lawyer supplies the real text (to confirm)." plus a skeleton of headings. No compliance statements.

---

## 8. Commerce (Medusa backend + Next.js storefront)

### 8.1 Backend setup (PR 1 sets up, PR 3 uses)
- Create the backend with `create-medusa-app` (2.23.2) pointing at the local Postgres, **without** the starter storefront option (the storefront is created separately from `medusajs/nextjs-starter-medusa`, M22 starting points). Keep the generated structure.
- Medusa Admin runs at `localhost:9000/app`. The local admin user is created by the setup script from `MEDUSA_ADMIN_EMAIL` and `MEDUSA_ADMIN_PASSWORD` in the git-ignored `.env`. The password is generated randomly by the script and printed once to the local terminal only, or set by the developer; it is never committed.
- Seed script (`npm run backend:setup`): one store; one region **India** (`in`, INR); one sales channel; a publishable API key linked to that channel (value written to the storefront's git-ignored `.env.local`); a placeholder stock location and inventory; one placeholder shipping option (flat); the 3 placeholder products from 5.1 with prices in INR; tax: none configured (to confirm). The script is idempotent (running twice does not duplicate).
- Payment providers enabled in the India region: **Medusa's built-in manual/system provider only** (verify the provider id in the installed version, for example `pp_system_default`; to confirm). No gateway plugin installed in PR 3. If Anshuman later approves a gateway sandbox, it is added as an optional, off-by-default provider whose keys exist only in git-ignored local env files.
- CORS: only `http://localhost:8000` (storefront) and `http://localhost:9000` (admin).

### 8.2 Storefront data layer
- Use `@medusajs/js-sdk` (the starter's data layer) for products, carts, shipping options, payment and orders. Keep the starter's server-side data functions where they work (M22), adapting them to a single region.
- The cart id is stored in an HTTP-only cookie (starter behaviour, to confirm). No tracking cookies, no analytics, no third-party scripts, no third-party fonts, no CDN-hosted libraries.
- Caching: product list and PDP may be cached/revalidated; cart and checkout are never cached.

### 8.3 Catalogue (Shop and PDP)
- Shop lists all published products in the India region with price in INR from the cheapest variant ("From ₹100" style). PDP shows variants as a radio group; selecting a variant updates price, SKU text and the pack artwork variant label. Add to bag adds the selected variant x quantity (1 to 10). Out-of-stock disables the button with text.
- Product images come from the poster set (9.8): `public/images/pack/{handle}-closed.webp` and `-open.webp`. Seeded product `thumbnail` points to them (path served by the storefront; to confirm how the starter resolves image URLs).

### 8.4 Cart
- Persisted via Medusa cart. Update quantity, remove (with Undo for 5 seconds, 11.7), subtotal, shipping estimate text, empty state. Mini cart count in the header updates without a full reload and is announced politely to screen readers (`aria-live="polite"`).
- Quantity limits 1 to 10 (placeholder, to confirm).

### 8.5 Checkout (test mode only)
Steps and fields: see page 5. Behaviour:
1. Contact: email required, validated.
2. Shipping address: all required except line 2; phone 10 digits (India mobile; allow +91 prefix; validate length only); PIN code exactly 6 digits; state from the ISO 3166-2:IN list (28 states and 8 union territories; build the list from ISO 3166-2:IN and verify it, do not rely on memory; to confirm); country fixed to India. Billing address = shipping address (no separate billing UI).
3. Delivery: the one placeholder option, preselected.
4. Payment: the manual/system provider; copy "Test mode: no payment is taken."; no card fields at all.
5. Review: summary, **Place test order** (primary). On success: complete the cart as an order via Medusa, redirect to the confirmation page, clear the cart cookie. On failure: show an inline error with a retry; do not lose the form.
- Server-side validation mirrors client-side. Errors are text plus icon (6.1) and are linked to fields with `aria-describedby`; focus moves to the first error.
- No email, SMS or webhook is triggered (no notification provider is configured). The confirmation says so.
- No account creation and no guest-to-account prompts.

### 8.6 Contact form (and any other non-commerce form)
- The FAQ and Contact form (name, email, message, plus a hidden honeypot field) posts to `/api/contact`, a stub that validates the input, **sends nothing and stores nothing** (it may log "contact form submitted (not sent)" to the server console without the message body), and returns success. The UI shows "PLACEHOLDER: this form does not send anything." Field limits: name 100, email 254, message 2000 characters. Rate limiting is not needed in test mode.

### 8.7 Empty, error and loading states
Every data page has loading (skeleton using neutral/secondary at low opacity), error ("Something went wrong. Try again." with retry), and empty states. If the backend is unreachable, the storefront shows a clear message ("The test shop backend is not running. Run npm run dev.") instead of a blank page.

---

## 9. The 3D pack (own spec)

The star of the show (M09): one big 3D pack, real-time WebGL, that opens as the visitor scrolls on Home; the same pack is a smaller viewer on every PDP. It must never hide the CTA or compete with the headline text.

### 9.1 Principles
1. Real-time WebGL with three.js through React Three Fiber (R3F). No pre-rendered video, no Kling, no Higgsfield.
2. **Procedural first pass:** the pack is built in code from a data-driven config. No 3D model file is downloaded. (When real dielines or a model arrive, the config or a GLB loader is swapped in, 9.11.)
3. Page text, CTAs and navigation are **HTML above the canvas**, never text drawn inside the canvas. The canvas is decorative-plus-informative and has a text equivalent.
4. Native scrolling only: no scroll-jacking, no smooth-scroll library, no wheel interception. The canvas has `pointer-events: none` on Home.
5. No download of HDR environment maps or any asset from the internet. All lighting is local.
6. Everything has a static fallback, and the fallback is the default render (server-rendered poster) so the first paint is fast and works without JavaScript.

### 9.2 Files (all under `apps/storefront/src/components/pack/` unless noted)
```
pack.config.ts        dimensions, parts, materials, artwork hooks (data only)
timeline.ts           PURE: getPackPose(progress) and keyframes. No three.js imports. Unit tested.
detect.ts             detectPackTier(), listeners for reduced motion, WebGL test, network hints
PackStage.tsx         Home hero: sticky stage, progress hook, captions, CTA slot, mode switching
PackViewer.tsx        PDP viewer: drag rotate, open/close toggle
PackScene.tsx         R3F scene: lights, camera rig, <PackModel/>, contact-shadow plane
PackModel.tsx         procedural geometry from config
PackLabel.ts          draws placeholder label textures to canvas (fonts must be loaded first)
PackStatic.tsx        poster fallback with Closed/Open toggle
usePackProgress.ts    scroll progress 0..1 for a section, with damping
src/app/lab/pack/...  dev-only test routes (?pack_progress=, ?pack_mode=), excluded from production
scripts/render-posters.mjs   renders posters from the scene with Playwright
```

### 9.3 The procedural pack (placeholder dimensions; real dielines to confirm)
- Units: 1 scene unit = 100 mm. Pack: **length 220 mm (x), width 48 mm (z), height 48 mm (y)**, wall thickness 1 mm, all from `pack.config.ts`. The pack lies on its long side, front toward the camera.
- Parts (each a mesh with its own group):
  - **Body (tray):** floor, front wall, back wall, two end walls (open top). Outside: paper material. Inside: secondary-colour lining.
  - **Lid:** top plate plus front skirt and two end skirts (12 mm deep), hinged along the **back-top edge** (an invisible pivot group at the hinge line along x). Opening rotates the lid about that axis through **105 degrees** (config), opening backwards.
  - **Contents:** a bundle of thin sticks (instanced cylinders: count 36 full tier, 12 lite tier; length 200 mm, radius 0.9 mm, slightly varied length and rotation from a **seeded** random so renders are repeatable), sitting in the tray and rising out when the lid is open. Colour: derived from accent #9A4F12.
  - **Optional stretch (only after everything else in PR 2 passes):** one procedural cinnamon quill (a spiral cross-section extruded along its length, accent-derived colour) resting beside the pack as the "one hero ingredient". If skipped, say so in the PR.
- **Edges:** rounded edge radius 1 mm using a rounded-box geometry on the full tier; plain boxes on the lite tier.
- **Artwork:** drawn at runtime to a 2D canvas per face by `PackLabel.ts`, after `document.fonts.ready`: paper #F4ECDD fill; the wordmark "Yatra" in Instrument Serif; the product name line in Geist 500; a small "PLACEHOLDER ARTWORK" tag in Geist; one thin accent rule. Colours only from Palette A. Face texture sizes: full 1024 px on the longest side, lite 512. **No claims text on the label** (section 5.3). Use a different small label text per product handle.
- `pack.config.ts` exposes `artwork: { front?: string; back?: string; ... }` URL overrides so real artwork or a dieline-derived texture set can replace the canvas drawings without code changes.
- Dispose of geometries, materials and textures on unmount (no leaks).

### 9.4 Rendering settings
- Canvas: `frameloop="demand"` (render only when scroll progress, damping, or a toggle changes), `dpr` range [1, 2] on the full tier, [1, 1.5] on lite, `alpha: true` (transparent, page shows through), `antialias: true` on full, off on lite, `powerPreference: "high-performance"`.
- sRGB output. Tone mapping off (so lit cream paper stays close to the token colour); review the screenshots and report in the PR how close the paper reads to #F4ECDD (not measured as a number unless you measure it).
- Lighting (matches the moodboard): one directional key light from upper left (about 45 degrees), intensity chosen so the paper does not blow out; a low hemisphere or ambient fill; **no shadow maps**. A soft contact shadow is a plane under the pack with a radial-gradient alpha texture (secondary colour, max 18% opacity), drawn once.
- Camera: perspective, field of view 28 degrees, looking at the pack centre.
- Background: transparent. Behind the stage the page is #F4ECDD; a tonal gradient toward accent at up to 6% opacity is allowed.

### 9.5 Scroll stage and timeline
- Markup: a `<section>` of tall height (**desktop and tablet: 400svh; mobile: 300svh**, constants in `timeline.ts`, falling back to `vh`); inside it a `position: sticky; top: 0; height: 100svh` stage that holds the canvas and the HTML overlay.
- Progress `p` (0 to 1) = (distance scrolled into the section) / (section height minus viewport height), clamped. Computed from `getBoundingClientRect` in a passive scroll listener with `requestAnimationFrame`. The rendered value follows `p` through exponential damping (`current += (target - current) * (1 - exp(-lambda * dt))`, lambda = 8, constant in config). Invalidate the canvas only while the difference is above 0.0005.
- `getPackPose(p)` is a **pure function** returning `{ yaw, pitch, lid, rise, camDist, camTargetY, caption }`. Keyframes (spec values for a first pass; Design Expert may revise; keep them in one array in `timeline.ts`):
| p range | What happens | yaw | pitch | lid | rise | camDist |
|---|---|---|---|---|---|---|
| 0.00 to 0.15 | closed pack, slow turn toward the viewer | -25 to -12 deg | 18 to 16 deg | 0 | 0 | 5.2 to 4.6 |
| 0.15 to 0.30 | hold closed, front label readable | -12 to -8 deg | 16 to 22 deg | 0 | 0 | 4.6 |
| 0.30 to 0.60 | lid opens (easeInOutCubic) | -8 to -6 deg | 22 to 32 deg | 0 to 105 deg | 0 | 4.6 to 4.3 |
| 0.60 to 0.82 | contents rise (easeOutCubic; a small per-stick stagger by index, at most 15% of the range) | -6 deg | 32 to 28 deg | 105 | 0 to 28 mm | 4.3 |
| 0.82 to 1.00 | settle; framing leaves room for the CTA | -6 deg | 28 deg | 105 | 28 mm | 4.3 to 4.2 |
- Interpolation: linear between keyframes inside a range, with the easing named above; no overshoot or bounce (so reduced motion and stillness behave).
- Captions (HTML, crossfade at most 200 ms, only when motion is allowed; the 3D tier never runs under reduced motion): caption index by p: [0, 0.25) 1, [0.25, 0.55) 2, [0.55, 0.80) 3, [0.80, 1] 4. Placeholder captions: 1 "PLACEHOLDER: A pack made to be opened." 2 "PLACEHOLDER: Every detail printed with care. Real copy to confirm." 3 "PLACEHOLDER: What is inside, listed plainly. Real ingredient list to confirm." 4 "PLACEHOLDER: Ready when you are." No claims. All four captions also exist in the DOM as readable text in a visually hidden list for assistive tech.
- **The CTA never hides:** a fixed `"Shop the range"` button slot lives in the stage overlay (desktop: lower-left in columns 1 to 5; mobile: bottom centre inside the stage with a safe-area inset), above the canvas in the stacking order, and is visible in the first viewport and at every p. The header Shop button is also always visible.
- Layout per breakpoint (the camera adapts, M16 grid): **desktop** captions in columns 1 to 5, pack centred around columns 6 to 12 (shift the pack group right so it sits in the right 60%); **tablet** captions bottom third, pack in the upper two thirds; **mobile** the same as tablet, pack fitted to the width (rule below). Fit rule: the pack's projected length at the current yaw must not exceed 85% of the visible width on mobile and tablet, and 60% on desktop; camera distance = max(keyframe distance, fit distance).

### 9.6 Capability tiers and fallbacks (the full matrix)
`detectPackTier()` runs on the client before mounting the canvas and sets `data-pack-mode` on the pack root. Evaluation order (first match wins):
| # | Condition | `data-pack-mode` | What the visitor gets |
|---|---|---|---|
| 1 | `prefers-reduced-motion: reduce` (also reacts live if the setting changes) | `static-reduced-motion` | No scroll animation, no turning, no crossfades. Non-pinned hero with the **open** poster, plus a "Show closed pack / Show open pack" toggle button that swaps the image instantly. The four captions are shown as normal text. Canvas never mounts. |
| 2 | WebGL not available: `getContext("webgl2")` then `"webgl"` returns null or throws, or the context is already lost | `static-no-webgl` | Same layout as row 1 (poster + toggle). |
| 3 | Slow network: `navigator.connection.saveData === true` or `effectiveType` is `slow-2g` or `2g` (where the API exists) | `static-slow-network` | Same as row 1 plus a **"View in 3D"** button the visitor can press to load the 3D chunk on demand (shows "about N KB" using the measured chunk size from the build, or no number if not measured). |
| 4 | Lite device: viewport width < 768, or (coarse pointer and `deviceMemory` <= 4 where available), or `hardwareConcurrency` <= 4 where available | `3d-lite` | Real-time 3D with the lite settings (below), 300svh section. |
| 5 | Otherwise | `3d-full` | Real-time 3D, full settings. |
Rows 4 and 5 are only the **initial** tier. After mount:
- **Chunk-load race:** the 3D chunk loads lazily after first paint (idle callback). If it has not loaded and rendered a first frame within **6 s** (constant, to confirm), the poster stays and the stage stays unpinned (static layout) rather than showing a half-loaded state; if the chunk arrives later the stage switches to 3D only if the visitor has not yet scrolled past the section. The pinned tall section only appears once 3D is ready (no empty tall scroll area).
- **Performance guard (drei `PerformanceMonitor`):** if average frame rate is below 30 fps for 2 s on `3d-full`, switch to lite settings; if below 24 fps for 3 s on lite, unmount the canvas and show `static-perf` (poster layout). Store the decision in `sessionStorage` so the page does not flip back and forth. (Thresholds to confirm.)
- **Errors:** an error boundary around the canvas and handlers for `webglcontextcreationerror` and `webglcontextlost` (call `preventDefault`, show the poster as `static-error`; if `webglcontextrestored` fires within 3 s, remount once; otherwise stay static).
- **No JavaScript / before hydration:** the server renders the static poster layout (mode `static-ssr`); everything except the 3D works.
Lite settings: dpr max 1.5, no antialias, 512 px textures, 12 sticks, plain boxes, section 300svh, no contact-shadow update after first draw, damping unchanged.
Static layout details: hero min height 70svh, the poster is the LCP image (`fetchpriority="high"`), width and height attributes set, CTA button visible in the first viewport. Poster alt text: "A closed Yatra incense pack and the same pack open, showing the sticks inside (placeholder artwork)", no claims. The toggle is a real `<button aria-pressed>`.
**Static modes must be a complete, designed page, not an error state.** Reviewers will look at each mode.

### 9.7 Accessibility of the 3D
- Canvas element: `aria-hidden="true"`, not focusable; the HTML overlay carries the meaning (four captions, CTA).
- No motion starts without scroll input (no idle spin, no autoplay). All motion is scroll-driven or user-triggered, so no pause control is needed.
- Under reduced motion no 3D runs (row 1). No flashing; no parallax beyond what the timeline defines.
- Keyboard: normal page scroll keys move the animation; the CTA and toggle buttons are reachable in tab order; visible focus.
- Text over or beside the canvas keeps contrast (6.1): captions sit on neutral background areas of the stage, not over the dark inside of the pack.

### 9.8 Posters rendered from the scene (no AI, no credits)
- `scripts/render-posters.mjs`: builds and serves the storefront in a mode with `ENABLE_LAB=1`, opens `/lab/pack-poster?state=closed|open&product={handle}` in headless Chromium via Playwright (software WebGL; flags such as `--use-angle=swiftshader` and `--enable-unsafe-swiftshader`, to confirm for the installed Chromium), waits for `window.__packReady === true` (set after fonts, textures and first frame), screenshots the canvas with a transparent background, converts to WebP at 1200 px and 600 px wide with `sharp` or `cwebp`, and writes `public/images/pack/{handle}-{state}-{width}.webp`.
- Fixed camera and pose per state: closed = pose at p 0.15; open = pose at p 1.0 (from `getPackPose`).
- 3 products x 2 states x 2 widths = 12 files. Budget: each 1200 px file <= 120 KB (to confirm). Commit them. Regenerate with `npm run posters`. The script fails loudly if WebGL is unavailable in its Chromium.
- Product cards and the cart use the closed poster; the PDP static fallback uses closed and open.

### 9.9 PDP viewer (PackViewer)
- Same scene and tiers, smaller (aspect 4:3, in the 12/8/4 grid). Full tier: horizontal drag rotates yaw within -60 to +20 degrees from the front, vertical movement is left to page scroll (`touch-action: pan-y`), no zoom, no pan, wheel is never captured. A button "Open pack" / "Close pack" (`aria-pressed`) tweens the lid over 600 ms (instant under reduced motion). Two buttons "Rotate left" / "Rotate right" for keyboard use. The label text on the pack changes with the product (and the variant label).
- Fallback: PackStatic with the product's two posters and the same toggle. Same `data-pack-mode` attribute and rules as 9.6.

### 9.10 Performance budgets (targets, to confirm; measure, never assume)
| Item | Target |
|---|---|
| Home initial JavaScript, excluding the 3D chunk | <= 200 KB gzip, **or** record the PR 1 baseline and do not exceed it by more than 10% (to confirm) |
| 3D chunk (three + R3F + drei parts + pack code), lazy loaded | <= 450 KB gzip (to confirm after the first measurement; import drei helpers individually, no big barrel imports) |
| Runtime textures | full: 1024 px longest side, lite: 512 px |
| Poster files | <= 120 KB each at 1200 px wide |
| Web vitals on Home, local production build, Lighthouse mobile preset | LCP <= 2.5 s, CLS <= 0.1, INP <= 200 ms (the public "good" thresholds) |
| Frame rate | desktop average >= 55 fps; mid-range phone average >= 30 fps. **Only real-device measurements count**; software-rendered headless numbers are not evidence. |
| 3D mount and unmount | no console errors or warnings; renderer memory counts (geometries, textures) return to baseline after unmount |
A build script `scripts/check-bundle-size.mjs` compares gzip sizes of the Home route's JS and the 3D chunk with these targets and fails `verify` when exceeded (after PR 1 records the baseline; if a target is wrong, change it in PR with a reason, do not silently skip). If a tool cannot be run, the PR says "not measured". Never write a performance score you did not measure.

### 9.11 Later: swapping in real artwork or a model (not part of this build)
`pack.config.ts` already supports per-face artwork URLs. If a real 3D model arrives (GLB), a `GltfPack` component replaces `PackModel`; the timeline contract (named nodes: `lidPivot`, `contents`) stays the same. Draco/meshopt and KTX2 are options then (to confirm).

---

## 10. Accessibility, responsive behaviour, performance

### 10.1 Accessibility (target WCAG 2.2 AA, to confirm)
- Semantic HTML first (M22: HTML for structure). One `h1` per page, ordered headings, landmarks, skip link, `lang="en-IN"`.
- Contrast per section 6.1 (the ratios in the table are the checkable truth). Large text means 24px or more (Instrument Serif has no bold, so the "bold 18.66px" large-text case does not apply).
- Keyboard: every control reachable and operable; visible focus (6.7); no keyboard trap; accordion and checkout steps operable with keyboard; focus moves to the first error after a failed submit and to the confirmation heading after placing the order.
- Forms: visible labels (not placeholder-only), error text linked via `aria-describedby`, `autocomplete` attributes on contact and address fields, input types (`email`, `tel`).
- Touch targets: 48px high controls (6.4). Minimum 44 by 44 CSS px for any tappable element (spec choice).
- Images: meaningful `alt`; decorative images `alt=""`. The 3D canvas is `aria-hidden` with its text equivalent (9.7).
- Motion: `prefers-reduced-motion: reduce` disables every non-essential animation: the 3D scroll animation, M27 effects, route-line drawing, accordion animation, skeleton shimmer. (CSS: a single reduced-motion block in the base stylesheet plus a JS hook `useReducedMotion()`.)
- Zoom and reflow: no horizontal scroll at 320 CSS px width and at 400% zoom on desktop; text can be resized to 200% without loss of content.
- Live regions: cart count and "Added to bag" use polite live regions.
- Tool: `@axe-core/playwright` (open source) on every page at 390 and 1280 widths: zero serious or critical violations. Axe does not find everything; the PR also records a manual keyboard pass for Home, PDP, Cart and Checkout.

### 10.2 Responsive behaviour
- Breakpoints and columns: section 6.5. Mobile-first CSS.
- Test widths: **360, 390, 768, 1024, 1280, 1536** CSS px; heights 800 (and 667 for mobile). At each: no horizontal overflow (`document.documentElement.scrollWidth <= innerWidth`), nav usable (mobile menu is a button with `aria-expanded`), text readable, CTA visible, no overlapping.
- Hero stage per 9.5 at each width.
- Images and posters use `srcset`/`sizes`; never upscale.

### 10.3 Performance (see 9.10 for the budgets)
- Fonts: WOFF2, preload only the two above-the-fold faces, `font-display: swap`; no layout shift caused by fonts beyond the swap (use `size-adjust` fallbacks if the swap shifts layout, optional).
- Server components by default (Next.js App Router); client components only where needed (the pack, cart interactions, accordion, forms).
- No third-party scripts, fonts or images. A Playwright test records every request on every page and fails if any origin other than the local storefront and the local backend appears.
- The 3D code is loaded only by the pack components (dynamic import with `ssr: false`), never in the global bundle.

---

## 11. Method rules as acceptance criteria

How to read this: each method is quoted **exactly as written** in `/workspace/05-WebDev/knowledge-base/methods.md` (copied verbatim, including its "What NOT to change" line). Below each quote, the numbered rules turn it into things a script or reviewer can check. Rules that go beyond the method text (a number or choice the method does not give) are labelled **spec choice** and listed under "To confirm". Where the method is unclear, the spec says so and does not fill the gap silently (methods.md rule 3).

### 11.1 M22: main method
> ## M22 — Code basics + "find solutions about 80% of the way there and then vibe code the rest"
> - **Source:** https://www.youtube.com/watch?v=vbFn0C-pvis, ≈10:39–11:57.
> - **What it is:** "You don't need to be a full stack developer. You just learn by doing."
> - **When to use:** Customisation beyond a builder's defaults.
> - **Exact steps:** "HTML for structure, CSS for style, then there's JavaScript for interaction"; "if you're working with platforms like WordPress, PHP basics can go a long way." "Find solutions that are about 80% of the way there and then vibe code the rest … Use code pens or snippets, even chat GBT … then you just tweak it until it does what you want." Learned via free Codecademy courses and "as projects … needed it". Example: a friend customised a WordPress WooCommerce plugin for a custom checkout.
> - **Tools named:** Codecademy, CodePen, ChatGPT, WordPress/WooCommerce.
> - **Bots:** Build.
> - **What NOT to change:** the starting point is an existing solution ~80% there; then tweak.
- **R-M22-1 Start from a working solution.** Each piece below starts from the named existing solution, then is tweaked until it does what this spec says (the method: "about 80% of the way there and then vibe code the rest"):
| Piece | Starting solution (80% solution) |
|---|---|
| Medusa backend | the app generated by `create-medusa-app` 2.23.2 |
| Storefront | `medusajs/nextjs-starter-medusa` (cart, checkout, product pages, data layer) |
| 3D scene, scroll-linked progress, hinge animation | the documented React Three Fiber and drei examples for scroll-driven scenes (look up the current docs; do not copy code with an incompatible licence; record the source link in the PR) |
| WOFF2 conversion | an existing font conversion tool (fonttools with brotli, or wawoff2) |
| Browser tests | the Playwright project template |
| Contrast / spacing / colour checks | small scripts written for this repo (no off-the-shelf tool covers the Yatra rules) |
- **R-M22-2 Record it.** The PR description has a table "Starting solution -> what I tweaked" with a row for every major piece in that PR. Checkable: the section exists and has at least one row per task group.
- **R-M22-3 Structure / style / interaction (the method: "HTML for structure, CSS for style, then there's JavaScript for interaction").** Pages are meaningful server-rendered HTML first; styling lives in the token-based stylesheets (no inline `style` props except setting CSS custom properties from data); JavaScript only adds interaction. Check: an ESLint rule forbids static inline `style` attributes; Playwright with JavaScript disabled still shows the content of Home, Shop, Ingredients, Burning and safety, Story, FAQ, Shipping and Legal (the static poster, headings and text).

### 11.2 M29: the coding agent's working rules
> ## M29 — Study the visual style first; new conversation; one tool per strength
> - **Source:** https://www.youtube.com/watch?v=jPEj1PkWjAY, 35:21 / 42:19–43:10 / 45:39–46:59.
> - **What it is:** Three working rules from the creator.
> - **When to use:** After importing a design into any AI tool; when choosing tools.
> - **Exact rules:** "whenever I import something to any AI tool … and I start adding new pages, I always have it study your visual style first." Prompt: "please study our visual style. After doing so, please build a lightweight contact me page." "try to start a new conversation here whenever you can." Tool split: "Claw Design's really good at a first draft, getting styling down based on examples that we like. Google anti-gravity is better at those interactions … instead of doing it all in lovable and burning through a lot of tokens … we can use the tools that have specific specialties and then move it to lovable when we're actually ready." And: "no AI tool is exactly the same."
> - **Tools named:** Claude Design, Google Antigravity, Lovable, Cursor, Codex, Claude Code.
> - **Bots:** Build, Design.
> - **What NOT to change:** the "study visual style" instruction comes before new pages are requested.
- **R-M29-1 Study the visual style first.** Before adding any page or component after PR 1, the agent reads `docs/DESIGN.md`, `tokens.css` and the existing `components/ui`, and writes a "Style study" note (5 to 10 lines: tokens, type steps, spacing tokens, grid, radius, components it will reuse) at the top of the PR description. It works to the instruction in the creator's wording: "please study our visual style. After doing so, please build [the page]". Check: the PR has the note, and new pages use only existing tokens and components (checked by the colour, spacing and type scripts).
- **R-M29-2 New conversation.** Each PR is built in a **new conversation** (a fresh agent run) that starts by reading this spec and the repo docs. Nothing is passed between PRs except what is in the repo. The PR description states "New conversation: yes".
- **R-M29-3 No two tools are the same ("no AI tool is exactly the same").** Do not assume this Cursor environment can do something. If Docker, Postgres, WebGL, Playwright browsers or network access are unavailable, say so under "Not verified" in the PR. Never claim a test or measurement that was not run.

### 11.3 M27: small hover and reveal effects only
> ## M27 — Google Antigravity for interactions and micro-animations
> - **Source:** https://www.youtube.com/watch?v=jPEj1PkWjAY, 23:20–37:41 (chapters 23:41 Antigravity, 25:38 Exporting, 26:20 Getting started, 27:05 Interaction effects, 32:52 Polishing).
> - **What it is:** Use Antigravity (Google's alternative to "Claude Code or Codex") "because it's best for introducing interactivity, hover effects, hover animations, moving things around".
> - **When to use:** Interactions to be added to a design built in Claude Design.
> - **Exact steps:** In Claude Design "share … export … export the project archive"; in Antigravity "open that folder" (unzip) and "run this project locally"; paste the saved interaction description from M24 with context ("on the homepage where we show our work … other pieces of work … here is a description of the interactivity …please review and let me know if you have any questions"); iterate with prompts such as: "I don't like the scroll effect inside of the card, but I would like this animation video to appear on the first project card on hover. Come up with an alternate treatment that still works, which does not have scrolling inside the card itself."; if an effect doesn't work: "we pivot" — "that's part of the design process". Then micro-interaction: "page elements fade in or slide up … add a very subtle … as the user scrolls down the page and on page load", and "make sure the margins … the navigation margin on the project page is the same as on the homepage." Check responsiveness by narrowing the window.
> - **Tools named:** Google Antigravity (anti-gravity.google), Claude Design.
> - **Bots:** Build (primary), Design.
> - **What NOT to change:** one change request at a time in the creator's wording style; consistent margins across pages.
Scope decided by Anshuman: **M27 only for small hover and reveal effects.** Cursor only, no Antigravity, no Claude Design. M27 does not cover real-time 3D, e-commerce or performance, and is not used for the 3D pack.
- **R-M27-1 One change request at a time.** Each effect is its own commit (message "effect: ..."). PR 5 lists the effects in the order built. (The method: "one change request at a time in the creator's wording style".)
- **R-M27-2 The only effects allowed (PR 5):** (a) ProductCard hover: image scales to 1.02 and the title gets an underline; (b) Button hover and pressed states (opacity of the fill changes by at most 8% using alpha on the same colour; no new colour); (c) reveal on scroll: sections and cards fade in and slide up by 16px over 400 ms (ease-out), once, using IntersectionObserver; (d) page load: the header content and the H1 fade in over 300 ms; (e) accordion open/close height transition 200 ms; (f) Story route line draws as it scrolls into view. Nothing else. (The method: "page elements fade in or slide up … add a very subtle … as the user scrolls down the page and on page load".) Keep it **very subtle**.
- **R-M27-3 If an effect does not work, "we pivot".** Replace it with a simpler treatment and list it under "Pivots" in the PR. No heroic fixes.
- **R-M27-4 Consistent margins ("the navigation margin on the project page is the same as on the homepage").** The header's left and right content edges and the container side margins are identical on all 12 pages at every breakpoint. Check: Playwright reads the bounding boxes of the header content and the first `main` container on each page and asserts equal left edges (tolerance 1px).
- **R-M27-5 Responsiveness by narrowing the window.** Playwright resizes 1536, 1280, 1024, 768, 600, 390, 360 on every page; no horizontal overflow and no overlapped controls (bounding-box check on header and CTA).
- **R-M27-6 Reduced motion.** All M27 effects are off under `prefers-reduced-motion: reduce` (a brief requirement, not from the method).

### 11.4 M15: type scale
> ## M15 — Type scale system
> - **Source:** https://www.youtube.com/watch?v=vbFn0C-pvis, ≈2:13–4:37.
> - **What it is:** "a simple set of rules that determines things like font sizes, letter spacing, and line height."
> - **When to use:** Setting up text styles so type "feels intentional instead of just eyeballed".
> - **Exact steps:**
>   1. Font size: "pick a base font size for your paragraph text. Typically … 16 pixels." Scale headings with a ratio; "popular one is called the major third scale … scale up in size from one text to the next by about 25%. So if your base size is 16, your H6 would be 20 and then your H5 would be 25." "Instead of using pixels, just use the rem values."
>   2. Letter spacing: "For body text, don't touch it … keep it the default. But for headings, you want to tighten it up a little bit as they get bigger."
>   3. Line height: "For paragraphs, go with about 150% of the font size" (16 px × 1.5). Headings: "tighten up the line height a bit".
>   4. Shortcut: "typescale.net. You pick your base size, choose a ratio, and then it just generates the whole system for you."
> - **Tools named:** typescale.net.
> - **Bots:** Design, Build, QA (check against scale).
> - **What NOT to change:** body letter spacing stays default; paragraph line height ≈150%; headings tighter.
- **R-M15-1 Base.** Body 16px = 1rem. `html` font-size is left at the browser default (100%). Check: computed body font-size is 16px.
- **R-M15-2 Scale.** The ratio is 1.25 and sizes are exactly the rem values in 6.3 (H6 1.25, H5 1.5625, H4 1.953125, H3 2.44140625, H2 3.0517578125, H1 3.814697265625). Check: `scripts/check-type-scale.mjs` computes base * 1.25^n and compares to the tokens (tolerance 0.001 rem), and Playwright checks the computed size of H1 to H6 on a lab page.
- **R-M15-3 Units.** Font sizes use rem only. Check: stylelint or a script finds no `font-size` in px.
- **R-M15-4 Letter spacing.** Body and paragraph text: default (`normal`). Headings: letter-spacing is tightened and gets tighter as the heading gets bigger (values in 6.3, **spec choice**). Check: computed paragraph letter-spacing is `normal`; heading letter-spacing values are non-increasing from H6 to H1.
- **R-M15-5 Line height.** Paragraphs 1.5 (150%). Headings tighter than 1.5 (values in 6.3, **spec choice**). Check: computed paragraph line-height / font-size = 1.5; each heading's ratio < 1.5.
- **R-M15-6 Shortcut.** typescale.net was not reachable from the box (it returned 401 to an earlier fetch), so the values are computed by hand and checked by script. No further action.

### 11.5 M16: grid
> ## M16 — Layout grid (12 / 8 / 4 columns)
> - **Source:** https://www.youtube.com/watch?v=vbFn0C-pvis, ≈4:37–5:33 (chapter "Perfecting Layout" 4:37).
> - **What it is:** "pro designers don't guess about where things should go on the page." Three things: "A grid system for structure, a spacing system for rhythm between elements, and … visual hierarchy to guide the eye."
> - **When to use:** Laying out any page.
> - **Exact steps:** "12 column layout on desktop, eight columns on tablets, and then four columns on mobile." Figma: "select your frame, come all the way down to layout guide, add the plus sign, change grid to columns, and then add the amount of columns".
> - **Tools named:** Figma.
> - **Bots:** Design, Build, QA.
> - **What NOT to change:** 12 / 8 / 4 columns by device.
- **R-M16-1 Columns.** 12 columns on desktop, 8 on tablet, 4 on mobile (breakpoints in 6.5, **spec choice**). Check: Playwright reads the computed `grid-template-columns` track count of `[data-grid]` at 1440, 900 and 390 widths and expects 12, 8, 4.
- **R-M16-2 Everything on the grid.** Page sections are laid out only with `<Container>` and `<Grid>`; components position themselves with column spans (`data-span-*` or utility classes). No free-floating fixed widths for page sections. Check: lint rule or script forbids `width:` in px on section-level elements (list in DESIGN.md); reviewer checks with the `?grid=1` overlay and attaches overlay screenshots for Home, Shop, PDP at 390, 768, 1280.

### 11.6 M17: 8-point spacing
> ## M17 — 8-point spacing
> - **Source:** https://www.youtube.com/watch?v=vbFn0C-pvis, ≈5:33–6:30.
> - **What it is:** "your spacing is always multiples of eight, like 8, 16, 24, 32" — "the same approach that's used by Google for material design and Apple".
> - **When to use:** Spacing between elements.
> - **Exact steps:** Figma: add a layout guide, set to grid, "change the size of the grid to whatever you're wanting to use" (8).
> - **Tools named:** Figma.
> - **Bots:** Design, Build, QA.
> - **What NOT to change:** multiples of 8.
- **R-M17-1 Tokens.** Spacing tokens are multiples of 8px (6.4).
- **R-M17-2 No other spacing values.** Every `margin`, `padding`, `gap`, `row-gap`, `column-gap`, `top/right/bottom/left` inset used for spacing uses a token (or 0, auto, %, vw/vh/svh for layout). Check: `scripts/check-spacing.mjs` parses all CSS and TSX style sources, flags numeric spacing values that are not multiples of 8px (0.5rem), with an allow-list of documented exceptions (1px and 2px borders and outlines are not spacing). Exceptions are listed in `docs/DESIGN.md`.
- **Known tension to record (not to resolve silently):** M02's own example uses a 4px padding; M17 says spacing is always multiples of 8. This spec follows M17 for spacing (8, 16, 24, ...) and applies M02 to those paddings.

### 11.7 M19: palette, 60-30-10, opacity
> ## M19 — Colour: limit the palette, 60-30-10, opacity for variations
> - **Source:** https://www.youtube.com/watch?v=vbFn0C-pvis, ≈7:38–9:15.
> - **What it is:** "Pro designers don't use more color, they use color more intentionally."
> - **When to use:** Choosing a palette.
> - **Exact steps:** "You don't need more than like two or three different colors for any project … each one should have a specific job." "603010 rule. So 60% are your neutral colors … background and text. 30% are your secondary colors … different backgrounds or cards, headers or visuals. And … the 10% is your accent colors … buttons or CTAs." "use opacity rather than adding more colors to your palette" (primary colour with the opacity lowered). "one good color used well beats five random colors any day."
> - **Tools named:** Figma.
> - **Bots:** Design, Build.
> - **What NOT to change:** 60/30/10 roles; two or three colours; he says one may expand "as you get more confident".
- **R-M19-1 Three colours only.** #F4ECDD, #2B1D14, #9A4F12. Check: `scripts/check-colours.mjs` scans CSS and TSX for colour literals (hex, rgb(), hsl(), named colours, Tailwind colour utilities) and fails on anything that is not one of the three (or their RGB triplets with alpha, or `transparent`, `currentColor`, `inherit`), outside `tokens.css`. Image content and the 3D materials (which derive from the three) are not scanned; 3D colours are defined in `pack.config.ts` with a comment naming the token each derives from.
- **R-M19-2 Roles.** Neutral = background (and text on dark sections); secondary = text on light, and dark surfaces; accent = buttons and CTAs (plus the focus ring on light backgrounds and the Placeholder tag). The method says neutrals are "background and text" and secondaries "different backgrounds or cards, headers or visuals"; Palette A as decided puts text in the dark secondary. This is the reading in the brand groundwork file; it is noted there as a point to consider. Do not change it without Anshuman.
- **R-M19-3 Variations by opacity, not new colours.** Check: no extra colour literals (R-M19-1); text levels per R-M12.
- **R-M19-4 Roughly 60/30/10.** Review (not a hard automated failure): in the Home and Shop screenshots, light neutral dominates, dark secondary is the second most used, accent is used only on buttons/CTAs and small marks. The PR states the reviewer's reading.
- **R-M19-5 Contrast guard.** `scripts/check-contrast.mjs` computes the WCAG ratio of every text-colour/background pair defined in tokens (including opacity levels) and fails if: small text is under 4.5:1; large text under 3:1; any accent-on-secondary or secondary-on-accent pair exists.

### 11.8 M12: text opacity levels
> ## M12 — Text opacity levels for hierarchy
> - **Source:** https://www.youtube.com/watch?v=pbhLsV-Dyho, Tip 5, 12:23–13:39.
> - **What it is:** Don't use 100% opacity for all text. Source idea: Google Material Design — "87% opacity for text that's high emphasis … and then 60% for the medium emphasis".
> - **When to use:** Hierarchy unclear: "Your eye immediately knows what to read first, what you can skim through, and then maybe what to ignore".
> - **Exact steps (demo):** "keep this headline at 100% opacity … take this subheading and drop that puppy all the way down to 70%." Before/after: all text 100% vs "a few levels".
> - **Tools named:** Figma; Google Material Design (as source).
> - **Bots:** Design, Build.
> - **What NOT to change:** headline stays 100%; levels are subtle.
> - **Note:** same idea appears in M19 ("use opacity rather than adding more colors").
- **R-M12-1 Levels.** Text colour tokens: `--text-100` = secondary at 100% (headlines); `--text-87` = 87% (high-emphasis body); `--text-70` = 70% (subheadings, secondary text; the method's demo drops the subheading to 70%); `--text-60` = 60% (medium emphasis, from the Material source idea: "87% opacity for text that's high emphasis … and then 60% for the medium emphasis"). The same levels exist for neutral text on dark sections.
- **R-M12-2 Headlines stay at 100%.** (The method: "keep this headline at 100% opacity".) Check: computed colour alpha of H1 to H6 is 1.
- **R-M12-3 Not all text at 100%.** Each page uses at least two levels. Check: Playwright finds both alpha 1 and alpha < 1 text on every page.
- **R-M12-4 The 60% level is large text only.** At 60%, secondary on neutral is 4.12:1 (fails 4.5:1 for small text), so `--text-60` may only be used for text of 24px (1.5rem) or larger. Small text uses 100%, 87% or 70%. Check: `check-contrast.mjs` and a computed-style test.
- **R-M12-5 Levels are subtle.** Implemented with colour alpha (`rgb(var(--secondary-rgb) / 0.7)`), not the CSS `opacity` property on whole elements (which would fade images and children).
- This is also the main way to build hierarchy without a bold Instrument Serif (6.2).

### 11.9 M02: concentric border radius
> ## M02 — Concentric border radius (3 steps)
> - **Source:** https://www.instagram.com/reel/DgVq7kDSK1N/ (Ariakit, 29 Nov 2026; shared as instagram.com/share/_sIOEh48h), 0:00–2:00. On-screen tabs: "Share the center", "Count the border", "The exception".
> - **What it is:** "the UI design math that makes a button's corners fit its card, from tight paddings to roomy ones, in 3 steps" (caption).
> - **When to use:** Nested rounded corners look off. Creator's example: card and button both radius 12: "the gap is four pixels on the sides, but almost six in the corner. That's the part that feels off." ("Even Claude gets this wrong.")
> - **Exact steps:**
>   1. **Share the center.** "Every rounded corner is part of a circle. These two have different centers. Line them up. And the gap is four all the way around. The math is one subtraction. Outer radius minus padding. 12 minus four. Eight." Called "concentric border radius".
>   2. **Count the border.** "even a one pixel border breaks it … The outer radius starts at the outside edge. So everything between the two edges counts. 12 minus one minus four. Seven." (On screen: outer radius − border − padding = inner radius.)
>   3. **The exception.** "The subtraction only works for small paddings. More padding, smaller radius. 4, 2, 0. This far apart, the two corners stop reading as a pair. So stay concentric, but never go below half the card's radius. Here, that's six. Then, as the edges move apart, ease back to the button's own radius. It's fully back at twice the card's radius." (On-screen chart: x-axis "distance between the edges", marks at 6, 12, 24; lines "concentric", "half the card's radius", "own radius".)
> - **Tools named:** none (example uses a Figma-style file card).
> - **Bots:** Design, Build (implementing radii), QA (checking corners).
> - **What NOT to change:** the floor of half the card's radius; the border counted in the subtraction; the easing back to the button's own radius at twice the card's radius.
- **R-M02-1 Concentric rule.** For a rounded element nested in a rounded parent: inner radius = outer radius - border - padding (the method: "Outer radius minus padding"; with a border, "12 minus one minus four. Seven.").
- **R-M02-2 Floor.** Never below half the card's radius: `max(outer - border - padding, outer / 2)`.
- **R-M02-3 Ease back.** As the distance between the edges grows, the inner radius eases back to the element's own radius, and is fully back at twice the card's radius. **The method does not say where the ease begins** (only that the chart's marks are at 6, 12 and 24 for a radius of 12, and that the floor is half the radius). Spec choice, to confirm: hold the floor from distance R/2 to R, then ease linearly from the floor to the own radius between distance R and 2R. Prefer designs where border plus padding is at most the card radius so this region is rarely used.
- **R-M02-4 Implementation.** `innerRadius(outer, border, padding, own)` in `src/lib` (pure function, unit tested with the method's own example: outer 12, border 0, padding 4 gives 8; outer 12, border 1, padding 4 gives 7; outer 12, border 0, padding 12 gives 6 (the floor)). A CSS pattern computes the same with custom properties for components. Radius tokens: card 24, control 16 (6.6; spec choice). Worked table to put in DESIGN.md: card radius 24 with padding 8 (border 1) gives 15; padding 16 gives 12 (floor); padding 24 gives about 12.2 (just past the floor, because the spec-choice ease from the floor toward the own radius starts at distance 24 and the distance here is 25).
- **R-M02-5 Where it applies.** Button inside a card, input inside a card, image inside a padded card (product card, cart line, summary panel, checkout step). Check: unit tests for the function; Playwright computes the inner element's border-radius for ProductCard image, Summary button and a Field inside a card and compares with `innerRadius()` for the actual padding and border (tolerance 0.5px).

### 11.10 M03: ten invisible UX details (checklist)
> ## M03 — 10 invisible UX details (checklist)
> - **Source:** https://www.instagram.com/reel/DgYitZrvLkW/ (Jack | Zen UX Design, 30 Nov 2026; shared as instagram.com/share/_4pC0BRrU), 0:00–0:23. Caption: "10 invisible UX details to know about and use for you app/website build!"
> - **What it is:** A list of ten small UX details (audio, in order): "Apple's corners ease in, they don't snap. The play button is nudge-right, so it looks centered. Dark mode is dark gray, not black. The bounce means that you hit the end, not that it froze. Your MacBook trackpad doesn't click, it vibrates. Your next likely letter gets a bigger tab area. Your canvas click is a recording [on-screen: Shutter sound — 'The click is a recording']. Undo send just waits a few seconds to send. Each password letter flashes before it turns into a dot. Lots of crosswalk buttons don't do anything."
> - **On-screen titles (1–10):** Squircle corners; Off-center play button; Dark mode is gray; Scroll bounce; Trackpad click; Keyboard tap areas; Shutter sound; Undo send; Password flash; Crosswalk buttons.
> - **When to use:** Reviewing or specifying details of an app/website build (creator's use: "for you app/website build").
> - **Exact steps:** none given beyond the list; the reel only names the ten details.
> - **Tools named:** none.
> - **Bots:** Design, Build, QA.
> - **What NOT to change:** the ten items as listed; don't add or drop items. The reel gives no implementation steps, so none are invented here.
The method gives the ten items and no implementation steps ("so none are invented here"), and says do not add or drop items. So this spec turns M03 into a **checklist the PR must answer**, not into invented implementations.
- **R-M03-1 Every PR from PR 3 on** includes the ten-line M03 checklist in its description, each line marked **Applied** (with a one-line note of what was done), **Not applicable** (with the reason), or **Deferred** (to which PR). The PR template has the ten lines.
- **R-M03-2 PR 5** must not leave any line blank. Items are never silently dropped.
- Suggested applicability (spec judgment, for the agent to confirm in each PR; not from the method):
| # | Item | Likely for Yatra |
|---|---|---|
| 1 | Squircle corners | Applicable to cards and buttons. Method gives no technique; choose one (for example `corner-shape: squircle` where supported, with plain radius as fallback) and note it. Works with M02. |
| 2 | Off-center play button | Not applicable unless a play button is added (none planned). |
| 3 | Dark mode is gray | Not applicable: no dark mode. (Dark sections use #2B1D14, a dark brown, not black.) |
| 4 | Scroll bounce | Applicable: do not disable native overscroll; the 3D stage must not trap it. |
| 5 | Trackpad click | Not applicable (hardware). |
| 6 | Keyboard tap areas | Not applicable (operating-system keyboard); form inputs use the right `type` and `inputmode`. |
| 7 | Shutter sound | Not applicable (no audio). |
| 8 | Undo send | Applicable: "Undo" for 5 seconds after removing a cart line (the removal commits after the wait). |
| 9 | Password flash | Not applicable (no passwords or accounts). |
| 10 | Crosswalk buttons | Applicable as a check: no button that does nothing; every control has a visible effect or is disabled with a reason. |

### 11.11 M23 (approved earlier in the brief; page goals and CTAs)
> ## M23 — Conversion thinking (one goal, CTAs, trust)
> - **Source:** https://www.youtube.com/watch?v=vbFn0C-pvis, ≈11:57–13:54 (chapter "Conversion Skills" 11:57).
> - **What it is:** "Most designers design for looks, but pro designers design for action." Lesson: a client redesign that "looked amazing" but "sales plummeted" because he "ignored the user journey".
> - **When to use:** Any page that must produce an action (buy, call, lead magnet).
> - **Exact steps:** 1) "every page needs to have just one goal" — "buy a product, sign up for a phone call, or get a lead magnet". 2) "clear strategic CTAs … visible within seconds of someone landing" — "a clear CTA in the hero section, one in the navigation, and then one about every two or 3 seconds as a user scroll[s] down" (caption wording; "seconds" is as captioned, unit unverified). 3) "trust, clarity, and … feelings": "know, like, trust, and feel something"; "testimonials and reviews and social proof".
> - **Tools named:** none.
> - **Bots:** Discovery (single goal in brief), Design, Build, QA (CTA check).
> - **What NOT to change:** one goal per page; CTA in hero + nav + repeated while scrolling.
- **R-M23-1** Each page has one goal (7.0). **R-M23-2** A CTA in the header on every page, one in the hero or top of the main content, and one at the end of each major section on long pages. The frequency "every two or 3 seconds" has an unverified unit in methods.md: no number is invented. Check: Playwright asserts a header CTA on all 12 pages and at least one body CTA on pages 1 to 4 and 7 to 9, 11.
- **R-M23-3** Trust: there are no real reviews. A labelled placeholder is used, never invented content.

---

## 12. Self-check against the approved brief (the agent fills this in the last PR; QA reuses it)
| Brief requirement | How it is checked | Section |
|---|---|---|
| 12 pages, Legal as one page, no account or lab-report page | Route test: the 12 routes return 200; the removed ones return 404 | 7.0 |
| English only | `lang="en-IN"`; no other language; no language switcher | 4 |
| Region India, INR, ₹ in Geist | Price component test; computed font-family of every "₹" element | 4, 6.2 |
| Palette A only | check-colours; check-contrast | 6.1, 11.7 |
| Instrument Serif regular and italic only, Geist variable, WOFF2 in repo, no faux bold | font tests; weight scan; `font-synthesis: none` | 3.2, 6.2 |
| Journey theme only on the story page | check-journey-isolation | 7.1 |
| 3D pack opens in real-time WebGL on scroll | Playwright pack tests with screenshots at p = 0, 0.25, 0.5, 0.75, 1 | 9 |
| Fallbacks: mobile, reduced motion, WebGL failure, slow network | Playwright modes matrix | 9.6 |
| CTA never hidden by the opening | bounding-box visibility test at each p | 9.5 |
| Buy flow works end to end (test mode) | e2e: catalogue to confirmation | 8 |
| Claims rules (no non-toxic etc.) | check-claims; review of 3D label and posters | 5.3 |
| Placeholders labelled; test-run banner; noindex | tests in 5.2 | 5 |
| M23 one goal, CTAs, trust (nothing invented) | R-M23 checks | 11.11 |
| Responsive layout | width sweep | 10.2 |
| Forms work (contact stub; checkout validation) | e2e | 8 |
| Links work | link-crawl script: every internal link returns 200 | 13.4 |
| No secrets; no paid services; no merge to main | check-no-secrets; PR hard-rule checklist | 0.1 |
| Preview | local only; free dev preview is "to confirm" | 2.4 |

---

## 13. Testing and the verify command

### 13.1 Unit tests (Vitest)
`getPackPose` (boundaries, monotonic lid, clamping, caption index), `detectPackTier` (with mocked `matchMedia`, `navigator.connection`, canvas contexts), `innerRadius`, price formatting (en-IN grouping), type-scale math, contrast math, claims scan, state-list validation, PIN and phone validators.

### 13.2 Static checks (Node scripts, all run by `npm run verify`)
`check-spacing`, `check-colours`, `check-contrast`, `check-type-scale`, `check-claims`, `check-journey-isolation`, `check-no-secrets` (scans tracked files for private-key blocks, tokens, long random strings in env-like files, and any non-empty value in `.env.example` that is not on its allow-list), `check-placeholders`, `check-bundle-size`, `check-fonts` (no weight above 400 for Instrument Serif; WOFF2 files exist; OFL texts present). Each prints what it checked and exits non-zero on failure. Scripts live in `scripts/` with their own unit tests where practical.

### 13.3 Browser tests (Playwright; Chromium; `npm run e2e`)
Run against a production build served locally with the seeded backend. Test files and what they prove:
- `pages.spec`: 12 routes, banner, placeholder tags, noindex, one H1, skip link, no third-party requests, no console errors, header CTA, link crawl.
- `design.spec`: fonts loaded; no bold on Instrument Serif; ₹ in Geist; type sizes; grid column counts; margins consistent; radius concentric checks; contrast of rendered text for sampled elements; no horizontal overflow at the width sweep.
- `pack.spec`: screenshots at p = 0, 0.25, 0.5, 0.75, 1 (via `?pack_progress=` on the lab route; the real scroll path is also tested once by scrolling the real Home page); the mode matrix: reduced motion (`emulateMedia({ reducedMotion: "reduce" })`) gives `static-reduced-motion`; forced WebGL failure (an init script that makes `HTMLCanvasElement.prototype.getContext` return null for webgl contexts) gives `static-no-webgl`; slow network (an init script setting `navigator.connection` to `{ saveData: true }`) gives `static-slow-network`; a 390 x 844 viewport gives `3d-lite`; desktop gives `3d-full`; in each mode the CTA is visible and clickable; unmount leaves no leaks; JavaScript disabled shows the static poster. Headless Chromium uses software WebGL: visual checks are valid, frame-rate numbers are not.
- `shop.spec`: catalogue, PDP variant switch, add to bag, cart update/remove/undo, checkout validation (bad PIN, missing email, bad phone), place test order, confirmation, cart cleared, backend-down message.
- `a11y.spec`: axe on all pages at 390 and 1280; keyboard walk of key flows.
- `motion.spec`: M27 effects present with motion, absent with reduced motion.
Screenshots for the PR are produced by a Playwright project `screens`: `npm run screens -- --pr=N` writes WebP files to `docs/pr-screenshots/prN/` at 390, 768 and 1280 widths for the pages in scope.

### 13.4 `npm run verify`
Runs, in order: lint, typecheck, unit tests, the static checks in 13.2, the production build. Must pass before any PR is opened. `npm run e2e` must pass or the PR lists exactly which tests could not run and why.

### 13.5 Manual checks for Anshuman or QA (not the agent's job)
Real-phone check of the 3D pack (frame feel, heat, battery, scroll smoothness) on at least one mid-range Android phone and one iPhone (which devices: to confirm); a slow-connection check with the browser's network throttling; keyboard pass; read-through for claims.

---

## 14. PR plan

Rules for all PRs: stacked branches, each PR opened against the previous PR's branch (PR 1 against `main`); never merge; never push to main; each PR is built in a new conversation (R-M29-2); each PR description follows section 15; `npm run verify` green; screenshots committed under `docs/pr-screenshots/prN/`; placeholders listed; hard rules (0.1) ticked. Anshuman merges, in order, only with his explicit approval.

### PR 1: Foundations
- **Branch:** `build/pr1-foundations` (base `main`).
- **Tasks:** repo structure (2.3); Node pin; compose with Postgres; Medusa backend from create-medusa-app; seed script with placeholder India/INR data and the publishable key written to a git-ignored file; storefront from the Next.js starter, trimmed to a single region and styled to tokens only (remove the starter's default styling that conflicts); the three WOFF2 files and `@font-face`; tokens (colour, opacity levels, type, spacing, radius, grid); `Container`, `Grid`, `Button`, `Link`, `Price`, `Placeholder`, `TestRunBanner`, `Header`, `Footer`, `MediaFrame`, `SectionHeader`; `innerRadius()`; the 12 route shells (H1, banner, one placeholder block, nav) plus 404; robots and noindex; all static-check scripts (13.2) with unit tests; the PR template; docs (SPEC copy, DESIGN, DECISIONS, PLACEHOLDERS, SPEC-DEVIATIONS); README; `.env.example` files; optional CI running `verify`; record the bundle baseline.
- **Not in this PR:** 3D, real page content, cart or checkout behaviour beyond what the starter gives, any e2e beyond the smoke test.
- **Acceptance criteria:**
  - **PR1-AC1** The tree matches 2.3 and `npm install` succeeds on Node >= 22.22.
  - **PR1-AC2** With Docker available: `npm run db:up && npm run backend:setup && npm run dev` starts Medusa (HTTP 200 on its health route) and the storefront (HTTP 200 on `/`). If Docker is not available in the agent environment, say so; do not claim this passed.
  - **PR1-AC3** `GET {backend}/store/products` with the local publishable key returns the 3 placeholder products with INR prices; running setup twice creates no duplicates.
  - **PR1-AC4** `docs/DECISIONS.md` records: all pinned versions; how Medusa 2.23.2 stores INR amounts; the payment provider id actually present; whether Redis is needed; the package manager choice.
  - **PR1-AC5** Fonts: 3 WOFF2 files + 2 OFL texts in `public/fonts/`; fonts load; no Instrument Serif element has weight > 400; ₹ renders in Geist (test).
  - **PR1-AC6** Tokens, type scale, spacing, grid, radius exist and match section 6 exactly; `check-type-scale`, `check-spacing`, `check-colours`, `check-contrast` pass.
  - **PR1-AC7** All 12 routes plus 404 render with the banner, one H1 and noindex; the 4/8/12 grid test passes.
  - **PR1-AC8** No secrets: `check-no-secrets` passes; `.env.example` files contain names only or fake local-only values; compose has no default password.
  - **PR1-AC9** `npm run verify` passes; baseline bundle sizes are written to `docs/DECISIONS.md`.
  - **PR1-AC10** The starter's unused features (account pages, wishlist, multi-region switcher, third-party scripts) are removed or unreachable.
- **Test steps:** the commands in 2.4; open the 12 routes at 390, 768, 1280; toggle `?grid=1`; run `npm run verify`; run the smoke e2e.
- **Screenshots:** 12 shells at 390/768/1280; the type-scale lab page; the colour/contrast lab page.

### PR 2: 3D pack spike plus fallbacks
- **Branch:** `build/pr2-pack-3d` (base `build/pr1-foundations`).
- **Tasks:** everything in section 9: config, timeline, detect, scene, model, label drawing, PackStage on Home (hero only), PackStatic, PackViewer (on its lab route, not yet on PDP), lab routes, poster script and the 12 poster files, tests, budget script wired.
- **Not in this PR:** product data wiring beyond the 3 handles; PDP integration; real artwork; the optional quill unless everything else is done.
- **Acceptance criteria:**
  - **PR2-AC1** `getPackPose` unit tests pass: values at the keyframe boundaries match the table in 9.5; lid angle never decreases with p; p clamps to [0,1].
  - **PR2-AC2** On Home (desktop, 3d-full) the pack is visible, opens through scroll, and screenshots at p = 0, 0.25, 0.5, 0.75, 1 show: closed; closed and turned; lid opening; lid open with sticks rising; settled. The pack reads as warm cream paper with a soft key light from the upper left and a soft contact shadow (visual direction 3.4).
  - **PR2-AC3** The CTA is visible and clickable at every sampled p in every mode.
  - **PR2-AC4** The mode matrix of 9.6 passes: reduced motion, forced WebGL failure, slow network (saveData), mobile (lite), desktop (full), no-JS (static poster). Each static mode is a complete layout with the toggle working.
  - **PR2-AC5** The performance guard downgrades full to lite and lite to static (unit-tested with a mocked monitor); the error boundary shows the poster on a thrown render error (test).
  - **PR2-AC6** Posters: 12 files exist, each <= 120 KB at 1200 px, transparent background, no claims text; the script is reproducible.
  - **PR2-AC7** No request to any non-local origin on Home or the lab routes; no HDR or external model downloads.
  - **PR2-AC8** Bundle: the 3D chunk is lazy (absent from the initial Home JS) and its gzip size is reported against the budget; if over budget, the PR says so and proposes a fix; it does not disable the check.
  - **PR2-AC9** After unmount, renderer memory counts return to baseline and there are no console warnings.
  - **PR2-AC10** Frame-rate numbers are reported only if measured on a real device; otherwise the PR says "not measured".
- **Test steps:** run Home on desktop and scroll slowly top to bottom; open `/lab/pack?pack_progress=0.5`; run `npm run e2e -- pack`; emulate reduced motion in the browser settings; emulate slow 3G with saveData off and on; disable WebGL in the browser flags; resize to 390 wide.
- **Screenshots:** the five p values on desktop; the same on mobile (lite); each static mode at 390 and 1280.

### PR 3: Commerce in sandbox / manual mode
- **Branch:** `build/pr3-commerce` (base `build/pr2-pack-3d`).
- **Tasks:** section 8 in full: shop list, PDP with variant selection, PackViewer integrated on PDP, cart with undo, checkout with validation, system payment provider, order confirmation, empty/error states, contact stub route (8.6), e2e tests, the M03 checklist in the PR description.
- **Acceptance criteria:**
  - **PR3-AC1** Shop and PDP show the 3 placeholder products from Medusa with ₹ prices in Geist, PLACEHOLDER in titles, posters as images.
  - **PR3-AC2** Selecting a variant changes price and label; Add to bag adds the right variant and quantity; the header count updates and a polite live message is announced.
  - **PR3-AC3** Cart: change quantity, remove with a 5-second Undo, totals correct (subtotal + placeholder shipping); empty state works.
  - **PR3-AC4** Checkout: required-field and format validation (email, 10-digit phone, 6-digit PIN, state list); errors are text plus icon with `aria-describedby`; focus goes to the first error.
  - **PR3-AC5** Place test order creates a real order in the local Medusa (verified by an API call in the e2e); the cart is cleared; the confirmation page shows the order number and the "no payment, no email" notice.
  - **PR3-AC6** Only the manual/system payment provider exists; no payment SDK, no card fields, no request to any payment host (test).
  - **PR3-AC7** No email, SMS or webhook is sent (no notification provider configured; the test checks the backend log/config).
  - **PR3-AC8** The contact stub validates and returns success, sends and stores nothing, and the UI shows the placeholder notice.
  - **PR3-AC9** With the backend stopped, the storefront shows the clear message, not a blank page or stack trace.
  - **PR3-AC10** The e2e happy path and three negative paths pass.
- **Test steps:** run the stack; place an order as a visitor in the browser; open the Medusa admin and see the order; repeat with invalid input; stop the backend and reload.
- **Screenshots:** Shop, PDP (3d and static), Cart (filled, empty), each checkout step, a validation error, confirmation, backend-down state, at 390 and 1280.

### PR 4: The 12 pages
- **Branch:** `build/pr4-pages` (base `build/pr3-commerce`).
- **Tasks:** content and layout of every page per 7.1, using only the design system; the Home sections other than the 3D hero; Ingredients, Burning and safety, Story (journey theme), FAQ and Contact, Shipping and returns, Legal; the cinnamon image in 2 places; placeholder labelling; meta; link crawl.
- **Acceptance criteria:**
  - **PR4-AC1** All 12 pages contain the sections listed in 7.1, with PLACEHOLDER labelling and no claims (check-claims passes).
  - **PR4-AC2** The journey theme appears only on /story and `check-journey-isolation` passes; the route line draws (motion) or is fully drawn (reduced motion).
  - **PR4-AC3** Every page has one goal, a header CTA and body CTA as required by R-M23-2.
  - **PR4-AC4** The cinnamon tile appears exactly twice (Home, Ingredients), in a MediaFrame with alt text and no claims; the other tiles do not appear anywhere in the repo's served assets (test).
  - **PR4-AC5** Link crawl: every internal link resolves to 200; the account and lab-report routes return 404.
  - **PR4-AC6** Margins are consistent across all pages (R-M27-4); the grid test passes on every page.
  - **PR4-AC7** `docs/PLACEHOLDERS.md` lists every placeholder block and file.
  - **PR4-AC8** No-JS check: the content of the seven content pages renders.
- **Test steps:** click through all 12 pages at 3 widths; run link crawl; run `verify`.
- **Screenshots:** all 12 pages at 390, 768, 1280 (full page).

### PR 5: Polish
- **Branch:** `build/pr5-polish` (base `build/pr4-pages`).
- **Tasks:** the M27 effects (6 only, one commit each, section 11.3); reduced-motion pass; accessibility pass (axe and keyboard); the M03 checklist complete; performance measurement with Lighthouse and the bundle script; responsive sweep fixes; final copy of the self-check table (section 12) with results; `docs/BUILD-NOTE.md` (max 20 lines: route, how to run the preview locally, what is done, what is not, known issues); README final; cleanup of dead code and unused dependencies.
- **Acceptance criteria:**
  - **PR5-AC1** Exactly the six M27 effects exist, each subtle, each off under reduced motion; the PR lists the pivots.
  - **PR5-AC2** Axe: zero serious or critical violations on all 12 pages at 390 and 1280; the manual keyboard pass is recorded for Home, PDP, Cart, Checkout.
  - **PR5-AC3** Lighthouse (mobile preset) results for Home, Shop and PDP on a local production build are recorded as numbers, or "not measured" with the reason.
  - **PR5-AC4** The width sweep passes on all pages; no overflow.
  - **PR5-AC5** The M03 checklist has ten answered lines; M02, M12, M15, M16, M17, M19 checks all pass in `verify` and e2e.
  - **PR5-AC6** The self-check table is complete with Pass / Fail / Not measured and evidence links.
  - **PR5-AC7** `docs/BUILD-NOTE.md` is 20 lines or fewer and names the local preview command; no hosted preview exists.
  - **PR5-AC8** No unused dependencies; no TODOs left that hide missing work (open items are in the PR).
- **Test steps:** run the full `verify` and e2e; run Lighthouse as documented; walk the flows by keyboard; toggle reduced motion.
- **Screenshots:** before/after of each M27 effect (or a short note where a screenshot cannot show it); a11y report summary.

After PR 5 the agent stops. Handover goes to QA and Handover Bot with the local run instructions. Go-live is **not** part of this spec (no hosting, domain or live payments exist).

---

## 15. Pull request description format
Save as `.github/pull_request_template.md` in PR 1, and use it for every PR.
```
## Summary
(3 to 6 lines: what this PR adds, in plain words. Which PR in the series. New conversation: yes.)

## Style study (M29)
(5 to 10 lines: tokens, type steps, spacing, grid, radius, components reused. PR 1: write "n/a, creating them".)

## What changed (M22)
| Piece | Starting solution | What I tweaked |
|---|---|---|

## Screenshots
(Paths under docs/pr-screenshots/prN/, grouped by page and width 390 / 768 / 1280. For the 3D pack: p = 0, 0.25, 0.5, 0.75, 1 and each static mode.)

## Test steps
1. (Exact commands to run from a clean clone.)
2. (What to click or scroll, and what you should see.)
3. (Commands for npm run verify and npm run e2e, with the result.)

## Acceptance criteria
(Copy the PR's list from the spec. Mark each: Pass / Fail / Not measured / Not verified, with a one-line evidence note.)

## Method rules
M15 / M16 / M17 / M19 / M12 / M02: pass or fail per rule ID (R-M15-1 ...), from the check output.
M27 effects (PR 5): list, one per commit. Pivots: ...
M03 checklist (PR 3 onward; all ten lines answered):
1 Squircle corners: Applied / Not applicable / Deferred (note)
2 Off-center play button: ...
3 Dark mode is gray: ...
4 Scroll bounce: ...
5 Trackpad click: ...
6 Keyboard tap areas: ...
7 Shutter sound: ...
8 Undo send: ...
9 Password flash: ...
10 Crosswalk buttons: ...

## Placeholders added
(List, and confirm docs/PLACEHOLDERS.md is updated.)

## To confirm (for Anshuman)
(Every spec choice or assumption you relied on.)

## Open questions / Not verified / Not done
(Anything you could not run or verify, with the reason. Be explicit: Docker, WebGL, real-device speed.)

## Hard rules
- [ ] Not merged and not pushed to main
- [ ] No secrets in the repo (check-no-secrets passed)
- [ ] No paid service, account, domain, hosting or live key
- [ ] No third-party request at runtime (test passed)
- [ ] All new placeholder content labelled; no claims (check-claims passed)
- [ ] No AI-generated media
```

---

## 16. Still to confirm (carry into the PR descriptions)
1. Repo name (`yatra-incense-site`) and whether @anshu-think is a user or an organisation; invite and access for the agent; branch protection on main.
2. Medusa 2.23.2 and all version pins; whether the storefront stays on the starter's Next.js 15.3.9 or moves to 16.x later; package manager (npm workspaces vs yarn); Postgres image tag; whether Redis is needed.
3. Whether Medusa stores INR amounts as rupees or paise in this version; the exact system/manual payment provider id.
4. Whether the cloud agent's environment can run Docker (for Postgres), Chromium with software WebGL, and Playwright. If not, which PRs can be verified only partially.
5. Spec choices not given by the methods: heading letter-spacing and line-height values and the one "Small" step (M15); breakpoints 768 / 1200 (M16); control height 48px and section padding (M17); radius tokens 24 and 16 and the point where the M02 ease begins; text levels 87/70/60 and the large-text-only rule for 60%.
6. Placeholder products, ₹100/200/300 prices, ₹50 shipping, quantity limit 10, pack size 220 x 48 x 48 mm.
7. 3D: keyframe values and caption ranges (Design Expert may revise); section heights 400svh / 300svh; fps thresholds 30 and 24; the 6-second chunk timeout; the lite-device rule; the performance budgets (200 KB, 450 KB gzip, 120 KB posters).
8. Reduced-motion and static layouts (poster + toggle): Design's confirmation.
9. Whether the AI-generated cinnamon tile may be used on the shipped test site, and whether it may ever go to a real launch (provenance: Higgsfield generation, 13 Dec 2026).
10. Whether CI (GitHub Actions free minutes) is allowed; whether a free dev preview is wanted at all (default: local only).
11. The Figma frames from Design Expert are not available; this spec defines the layouts. Frames, if produced later, override the layout details in section 7 (not the rules).
12. Logo: not chosen (wordmark text is a stand-in).
13. Hosting, domain, payment gateway, tax, shipping partners, policies, real content: all out of scope for this test run.

---

## Appendix A. Brand files to attach to the cloud agent task
Required (1.56 MB total, 6 files): the two Instrument Serif TTFs, the Geist variable TTF, the two OFL texts, and `tile_05_cinnamon_bark.png`. Sizes in section 3. Also attach this spec (`build-spec.md`). Optional: `build-plan.md` for background.
