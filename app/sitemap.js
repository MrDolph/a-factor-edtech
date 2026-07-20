export default function sitemap() {
  const base = "https://afactoredtech.com.ng";
  const routes = ["", "/products", "/about", "/contact", "/docs", "/legal"];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
