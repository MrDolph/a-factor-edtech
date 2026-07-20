/* ---------------------------------------------------------
   DESIGN TOKENS
   Navy Deep   #050D1A  — hero/footer background base
   Navy        #0B1E3D  — primary ink, panels
   Navy Light  #13294F  — secondary panels, hover states
   Gold        #C9963A  — primary accent, CTAs, seal
   Gold Light  #E8C77E  — gradient highlight, hover accent
   Cream       #FAF6EC  — light section background
   Blue Steel  #2C5C8A  — secondary accent, links, gradients
   Display face: Fraunces (serif, editorial, carries the
   "mature/official" register). Body: Inter. Utility/labels:
   IBM Plex Mono (used sparingly for the RC-number-style tags,
   evoking a registry/document feel appropriate to the brief).
--------------------------------------------------------- */

export const T = {
  navyDeep: "#050D1A",
  navy: "#0B1E3D",
  navyLight: "#13294F",
  gold: "#C9963A",
  goldLight: "#E8C77E",
  cream: "#FAF6EC",
  creamDim: "#F0EAD9",
  blueSteel: "#2C5C8A",
  ink: "#1A2333",
};

// Hardcoded fallback — used whenever Sanity isn't configured, is unreachable,
// times out, or returns no products. This array is the safety net: the site
// never breaks or goes blank just because the CMS had a bad moment.
export const FALLBACK_PRODUCTS = [
  {
    name: "AfacPara",
    tagline: "AI writing platform for African students & professionals",
    detail:
      "Rewrite, refine, and polish academic and professional writing — built with a fallback-secured multi-provider AI pipeline for reliability.",
    status: "Live",
    href: "https://AfacPara-frontend.vercel.app",
  },
  {
    name: "AFacSIMS",
    tagline: "Modern school management, made simple",
    detail:
      "Trusted by 500+ Nigerian schools to handle student records, WAEC-style report cards, and daily school operations in one place.",
    status: "Live",
    href: "https://afacsims.com.ng",
  },
  {
    name: "A-Factor Exam Voucher Hub",
    tagline: "E-commerce platform for exam vouchers",
    detail:
      "A dedicated storefront for purchasing exam vouchers online — built for students who need fast, reliable access without the usual queues.",
    status: "Live",
    href: "https://afac-evh.vercel.app",
  },
  {
    name: "Credential Chain",
    tagline: "Blockchain-based university credential verification",
    detail:
      "A tamper-proof credential issuance and verification system for tertiary institutions, letting employers and schools verify certificates on-chain.",
    status: "Live",
    href: "https://mrdolph.github.io/certiVerf",
  },
  {
    name: "A-Factor STEM Studio",
    tagline: "Interactive STEM learning studio",
    detail:
      "A large-scale, in-progress platform for hands-on STEM learning — built to bring interactive science, tech, engineering, and math content to students.",
    status: "In Development",
    href: "https://afactor.vercel.app",
  },
  {
    name: "A-Factor Academy",
    tagline: "Where teachers and students meet",
    detail:
      "A freemium/premium/custom platform for teachers to onboard and manage students for private engagement, create content, issue verifiable certificates, and run live or pre-recorded lessons. Admins manage accounts across the platform, and a user can hold both teacher and student roles.",
    // status: "Concept",
    status: "In Development",
    href: "https://afactor-academy.vercel.app",
  },
];

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
