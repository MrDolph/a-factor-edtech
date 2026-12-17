import { COMPANY } from "./content";
export const isProduction = process.env.VERCEL_ENV === "production";
export function pageMetadata(title, description, path) {
  return {
    title,
    description,
    alternates: { canonical: COMPANY.url + path },
    openGraph: { title, description, url: COMPANY.url + path },
  };
}
