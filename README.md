# A-Factor EdTech Solutions V2

Corporate website built with Next.js App Router, React, Tailwind and optional Sanity public product content. Development branch: `upgrade`. Production branch: `main`. Use the existing Vercel project `a-factor-edtech`; do not create another project or change DNS.

## Local development

Working directory: `C:\DevCorner\afactor-site`. Node 24.x and pnpm 11.14.0.

```powershell
Set-Location -LiteralPath 'C:\DevCorner\afactor-site'
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. For the same QA port used during development:

```powershell
pnpm dev --hostname 127.0.0.1 --port 3100
```

## Checks

```powershell
pnpm test
pnpm lint
pnpm build
pnpm start --hostname 127.0.0.1 --port 3100
# In another terminal, with the server running:
pnpm qa:http
```

`qa:http` expects a non-production build and verifies 29 content routes, five 404 cases, canonical/preview metadata, six products and email/WhatsApp contact links. `AFACTOR_QA_URL` can select another preview or local server.

Browser checks use Playwright, Chrome and axe. These tools are optional operator dependencies, not shipped application dependencies:

```powershell
npm install --prefix "$env:TEMP\afactor-v2-qa" --package-lock=false playwright @axe-core/playwright
$env:AFACTOR_QA_MODULES = "$env:TEMP\afactor-v2-qa\node_modules"
pnpm qa:browser
```

The script uses installed Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`. Screenshots and raw QA reports are written to ignored `qa-results/`. Keep actual execution results in QA_CHECKLIST.md and DEVELOPMENT_LOG.md; a command listed here is not evidence of a pass.

## Architecture and content

- `app/`: Home, Products, Services, Portfolio, Research, About, Contact, Docs and Legal; static detail pages for established products/services/projects/research; branded 404 and error boundary.
- `components/`: shared navigation, footer, page/section introductions, cards, enquiry section and original Seal emblem.
- `lib/content.js`: local products, services, projects, research and company identity. Update verified content here. Do not invent statistics, registration status, commissioned projects or research outcomes.
- `lib/data.js`, `lib/sanity.js`, `lib/product-content.mjs`: optional public Sanity products with safe fallback and document validation.
- `lib/seo.js`: canonical metadata helpers and deployment-environment indexing rules.
- `tests/`: CMS fallback and link-validation regression tests.
- `scripts/`: HTTP/browser QA.

Navy/gold colours and Fraunces, Inter and IBM Plex Mono fonts retain the original brand. Fonts load from Google Fonts; local serif/sans/monospace fallbacks remain available. Project illustrations are labelled and do not represent actual screenshots.

## Optional Sanity

Use `.env.local.example` as the configuration reference. `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` identify public content; no write token is used. Never add private keys or tokens to client variables or Git.

Absent or invalid configuration, failed fetches, empty responses and unusable documents use local content. Partial CMS catalogues retain the six established platforms, with local detail metadata merged for recognised names/URLs. CMS URLs must be HTTPS without embedded credentials. Catalogue pages and product details revalidate every 60 seconds. `sanity-schema-example/product.js` remains the reference product schema; additional sections currently use local content.

## Contact and SEO

Owner-confirmed email: `hello@a-factoredtechsolutions.com.ng`. Email links open the visitor’s email application. WhatsApp links use the owner-approved business number +234 813 787 2189 and a suggested enquiry message; visitors choose whether to send it. No message is sent automatically. The floating action and Contact-page link use standard HTTPS click-to-chat links, with no embedded chat SDK. No form or form backend is claimed.

Canonical production URL: https://www.a-factoredtechsolutions.com.ng. Only `VERCEL_ENV=production` allows indexing. Local and Preview builds return noindex metadata and X-Robots-Tag, and disallow crawling. Do not manually set a Preview deployment to production mode.

## Staging and production

After checks and diff review, publish validated commits to `origin/upgrade`. Verify that the existing Vercel Git integration produces a Preview for the exact branch and commit. If it does not, investigate before changing project-wide settings; any manual deployment must use the existing project’s Git connection and the exact upgrade commit.

Existing Vercel settings require sign-in for preview URLs. Keep protection enabled; the owner can review through their Vercel account. Record the actual deployment URL, commit, status and access limitations.

`main`, production deployments, DNS, aliases and production environment settings remain unchanged during this phase. Owner design review and explicit production approval are required before merge or release.

See PRD.md, IMPLEMENTATION_PLAN.md, DEVELOPMENT_LOG.md, CHANGELOG.md and QA_CHECKLIST.md for requirements and current evidence.

Production release checkpoint (2026-12-18): the owner explicitly authorised merging upgrade into main after the compact WhatsApp refinement and release checks. The existing Vercel main Git integration is the production release path. This permission is specific to this release, not blanket approval for future main changes, project settings, DNS or paid resources. Actual outcomes are recorded in DEVELOPMENT_LOG.md and docs/evaluation/production-release-2026-12-18.json. Use AFACTOR_QA_ENV=production with qa:http for production robots/header assertions; the default remains Preview protection checks.

V2 is live as of 2026-12-18 at https://www.a-factoredtechsolutions.com.ng following explicit owner approval. Production application merge: f79c617; verified routes/indexing and desktop/mobile WhatsApp behaviour. The release evidence document records measured checks and remaining limitations. Future changes continue on upgrade; further production publication requires approval.
