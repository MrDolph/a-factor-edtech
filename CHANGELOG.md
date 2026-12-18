# Changelog

## Unreleased: V2 preparation, 2026-12-17

Added project requirements, operating instructions, phased implementation plan, QA checklist and initial audit log. Existing upgrade branch fetched and checked out. No application changes, production changes, commits or deployment.

## V2 implementation in progress (2026-12-17)

Owner approved implementation/staging approach, contact email and Next.js security upgrade. Added expanded corporate sections and detail routes, responsive brand/navigation, qualified content, safe CMS fallback and preview SEO protections. Production/main unchanged. QA and deployment evidence will be recorded after execution.

Local V2 validation completed: Next 15.5.31 build, ESLint, eight regressions, frozen install, route/preview SEO checks and automated browser/accessibility checks passed. Full dependency audit reported no advisories. Staging publication pending; main/production unchanged.

Preview source 9410f20 published to upgrade and READY in the existing Vercel project. Authenticated hosted route/SEO/contact checks passed; owner review pending. Production remains unchanged. See docs/evaluation/v2-preview-2026-12-17.json.

## 2026-12-18

Restored original slow rotation on homepage hero logo. Header/footer remain still; reduced-motion disables animation. Local browser check passed. Preview publication pending; main/production unchanged.

## 2026-12-18 WhatsApp contact

Added floating and Contact-page WhatsApp business links for owner-approved +234 813 787 2189, with suggested enquiry text, separated back-to-top action and updated contact/privacy copy. Targeted lint and eight responsive browser/accessibility views passed; keyboard navigation intercepted with no message sent. Preview publication pending; main unchanged.

Removed visible WhatsApp phone-number text at owner request; retained both click-to-chat buttons and destination. Targeted local DOM/link checks and lint passed; Preview update pending.

## 2026-12-18 production release preparation

Made the floating WhatsApp action a compact 48px icon with accessible name and native hover label; retained full Contact-page button. Owner explicitly authorised main merge/live publication after this refinement. Eight responsive Chrome/axe views, regression suite 8/8 and current zero-advisory dependency audit passed. Final production build/routes, merge and deployment remain pending until measured.

## V2 released — 2026-12-18

Merged approved upgrade into main (f79c617) and verified production READY on the existing domain: https://www.a-factoredtechsolutions.com.ng. Compact WhatsApp icon, full Contact-page button and rotating hero logo included. Public production routes/indexing/contact checks and live desktop/mobile checks passed. No DNS or hosting-setting changes. See docs/evaluation/production-release-2026-12-18.json.
