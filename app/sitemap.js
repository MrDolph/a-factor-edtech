import {
  COMPANY,
  PRODUCTS,
  SERVICES,
  PORTFOLIO,
  RESEARCH,
} from "@/lib/content";
export default function sitemap() {
  const routes = [
    "",
    "/products",
    "/services",
    "/portfolio",
    "/research",
    "/about",
    "/contact",
    "/docs",
    "/legal",
    ...PRODUCTS.map((p) => "/products/" + p.slug),
    ...SERVICES.map((s) => "/services/" + s.slug),
    ...PORTFOLIO.map((p) => "/portfolio/" + p.slug),
    ...RESEARCH.map((r) => "/research/" + r.slug),
  ];
  return routes.map((route) => ({
    url: COMPANY.url + route,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.split("/").length > 2 ? 0.5 : 0.7,
  }));
}
