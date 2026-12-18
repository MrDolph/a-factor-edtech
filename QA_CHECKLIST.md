# QA checklist

Measured on 2026-12-17. See docs/evaluation/v2-local-2026-12-17.json and DEVELOPMENT_LOG.md for scope, failures corrected and evidence hashes.

- [x] Correct repository; upgrade tracks existing origin/upgrade.
- [x] Main/origin/main unchanged at ebf4c226772f2009e01e001d39bbf32df56f3caa after fresh fetch.
- [x] Separate temporary-directory frozen-lockfile install passed, lifecycle scripts disabled.
- [x] Development server rendered successfully after fixes; final QA used production build.
- [x] Next.js 15.5.31 production build exited 0, 37/37 pages generated.
- [x] Configured ESLint check passed.
- [x] Node regression tests 8/8 passed: CMS fallback/content validation and script-safe JSON-LD.
- [x] Full dependency audit reported zero advisories at execution time.
- [x] HTTP regression after final build: 29 content routes 200, five invalid-route cases branded 404.
- [x] Six products, confirmed email and mailto-only contact; no message sent.
- [x] Correct canonical metadata/JSON-LD, sitemap, preview noindex metadata/header and disallow robots.
- [x] Chrome browser run: 21 results, no page errors; no overflow at 1440/768/390/320 widths; 17 axe-audited views with zero WCAG A/AA violations.
- [x] Mobile menu expand/Escape/route close, reduced motion and skip-link focus passed.
- [x] Desktop and mobile screenshots inspected locally; project illustrations explicitly labelled.
- [x] External URLs checked read-only: seven titled pages reached; three WordPress browser challenges and one voucher-site timeout remain qualified.
- [x] Existing Vercel project/current main production deployment verified; Preview SSO protection retained.
- [x] Reviewed staged file list and diff; raw QA output/screenshots ignored.
- [x] Exact upgrade runtime commit 9410f20 Preview READY; authenticated hosted route/SEO/contact checks passed.
- [ ] Owner preview access and design acceptance.

Not claimed: full product feature verification, live CMS dataset audit, delivered enquiry email, screen-reader audit, comprehensive accessibility certification or performance audit. ESLint 9 is deprecated upstream but retained for Next 15 compatibility. Production approval was pending at that historical checkpoint; the owner approved this release on 2026-12-18 and its measured results are recorded below.

## 2026-12-18 logo refinement

- [x] Owner reports Preview access and positive design review; requests original rotating-logo behaviour.
- [x] Local Chrome confirms hero rotation (40 seconds, infinite, changing transform), static header/footer and reduced-motion override; no page errors.
- [x] Configured pnpm lint passed.
- [ ] Updated Preview publication verification.
- [ ] Explicit production release approval (still required).

## 2026-12-18 WhatsApp refinement

- [x] Owner approved business number and click-to-chat design.
- [x] Configured lint passed.
- [x] Eight Chrome views: correct links/message, mobile/desktop spacing, no horizontal overflow, no axe violations or page errors.
- [x] Keyboard activation opens a new tab; test navigation intercepted, zero messages sent and no automatic WhatsApp requests.
- [x] Contact/privacy documentation updated; email retained, no form/backend introduced.
- [ ] Updated existing-project Preview/cloud build and hosted WhatsApp markup verification.

## 2026-12-18 button-only WhatsApp presentation

- [x] No WhatsApp number in visible homepage/Contact text; one/two WhatsApp links retain the intended account destination.
- [x] Configured lint passed; no WhatsApp request or message sent.
- [ ] Updated Preview deployment and hosted text/link check.

## 2026-12-18 production release checks

- [x] Explicit owner approval for main merge/live publication after WhatsApp refinement.
- [x] Compact 48px circular icon, accessible name/native hover label and full Contact-page action retained; no visible phone number.
- [x] Eight corrected Chrome/axe checks at 1440/768/390/320: no errors, no overflow/violations, keyboard focus and separation from back-to-top verified. First harness setup failure is recorded in the log.
- [x] Existing Node regression suite 8/8; current full dependency audit zero advisories.
- [x] Final production-mode build exited 0 (37/37); local production HTTP checks passed 29 content routes, five 404s and indexing/contact assertions.
- [x] Reviewed upgrade 32c524d merged as f79c617; existing-project production deployment READY.
- [x] Public-domain checks passed: 29 content routes, five 404s, indexing/canonical/contact checks and four live Chrome desktop/mobile views; evidence recorded.

This dated approval supersedes earlier pending production-approval entries. No independent screen-reader certification, private-data transfer, messaging action or DNS change is included.
