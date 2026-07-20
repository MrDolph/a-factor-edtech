# A-Factor EdTech Solutions — Website

Next.js 14 (App Router) site for A-Factor EdTech Solutions.

## Structure

- `app/` — pages (`/`, `/products`, `/about`, `/contact`, `/docs`, `/legal`) + root layout
- `components/` — Header, Footer, Seal (shield emblem), Tag, BackToTop
- `lib/theme.js` — brand colors, product list, nav links — edit here to update content site-wide

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Editing content

- **Products**: edit the `PRODUCTS` array in `lib/theme.js` — every product card on the
  homepage and `/products` page pulls from this one list.
- **Colors**: edit the `T` object in `lib/theme.js`.
- **Contact email**: currently `hello@afactoredtech.com.ng` — update in `app/contact/page.jsx`.
- **Docs / Legal pages**: currently placeholders — fill in `app/docs/page.jsx` and
  `app/legal/page.jsx` once you have real content (CAC certificate details, terms, etc.).

## Products: Sanity CMS with hardcoded fallback

Products can come from Sanity, but the site never depends on it being up.

**How the fallback works** (`lib/data.js`):
1. No `NEXT_PUBLIC_SANITY_PROJECT_ID` set → uses `FALLBACK_PRODUCTS` from `lib/theme.js`.
2. Env var set but the Sanity request fails (network error, wrong project ID,
   dataset down) → catches the error, uses `FALLBACK_PRODUCTS`.
3. Sanity responds but has zero product documents → uses `FALLBACK_PRODUCTS`.
4. Only when Sanity is reachable **and** has at least one product does the
   CMS content actually get used.

So you can connect Sanity whenever you're ready, and if it's ever
misconfigured, down, or empty, the site quietly keeps showing the hardcoded
products instead of breaking or going blank.

**To connect it:**
1. Create a Sanity project (`npm create sanity@latest` — can live in a
   separate folder/repo, it doesn't need to be inside this project)
2. In that Studio, add a `product` document type — see
   `sanity-schema-example/product.js` for the exact field names this site
   expects (`name`, `tagline`, `detail`, `status`, `href`, `order`)
3. Copy `.env.local.example` to `.env.local` and fill in your project ID
   (find it in sanity.io/manage or `sanity.config.js`)
4. Add real products in the Studio — once at least one exists, the live
   site switches over to CMS content automatically (checked every 60s via
   `export const revalidate = 60` in the page files)
5. On Vercel, add the same env vars under Project → Settings →
   Environment Variables so production picks them up too

To go back to hardcoded-only at any time, just remove the env vars — no
code changes needed.

## Deploying to Vercel

1. Push this folder to a GitHub repo (e.g. `MrDolph/afactor-edtech-site`)
2. Go to vercel.com → New Project → import that repo
3. Framework preset: Next.js (auto-detected), no extra config needed
4. Deploy
5. Once deployed, go to Project → Settings → Domains and add `afactoredtech.com.ng`,
   then update your domain's DNS (A/CNAME records) to point to Vercel as instructed there

## Notes

- The shield emblem is inline SVG (`components/Seal.jsx`), not an image file, so it stays
  crisp at any size with no extra network request.
- Fonts (Fraunces, Inter, IBM Plex Mono) load via Google Fonts `@import` in
  `app/globals.css`.
