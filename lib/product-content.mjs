export const safeHttps = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
};
export function normaliseProducts(documents, fallback) {
  if (!Array.isArray(documents) || !documents.length) return fallback;
  const items = documents.filter(
    (p) =>
      p &&
      typeof p.name === "string" &&
      p.name.trim() &&
      typeof p.tagline === "string" &&
      p.tagline.trim() &&
      typeof p.detail === "string" &&
      p.detail.trim() &&
      safeHttps(p.href),
  );
  if (!items.length) return fallback;
  const unique = new Map();
  for (const p of items) {
    const match = fallback.find(
      (f) =>
        f.name.toLowerCase() === p.name.trim().toLowerCase() ||
        safeHttps(f.href) === safeHttps(p.href),
    );
    const status = [
      "Live",
      "In Development",
      "In development",
      "Concept",
      "Platform",
      "Research prototype",
    ].includes(p.status)
      ? p.status
      : "Platform";
    const item = {
      ...match,
      name: p.name.trim(),
      tagline: p.tagline.trim(),
      detail: p.detail.trim(),
      href: safeHttps(p.href),
      status: match?.slug === "certiverf" ? "Research prototype" : status,
    };
    unique.set(item.href, item);
  }
  // Preserve the six established platforms even when the CMS contains only part of the catalogue.
  for (const p of fallback)
    if (
      ![...unique.values()].some(
        (item) => item.slug === p.slug || item.href === safeHttps(p.href),
      )
    )
      unique.set(safeHttps(p.href), p);
  return [...unique.values()];
}
export async function loadProducts(client, fallback, query) {
  if (!client) return fallback;
  try {
    return normaliseProducts(await client.fetch(query), fallback);
  } catch {
    return fallback;
  }
}
