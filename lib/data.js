import { sanityClient, sanityConfigured } from "./sanity";
import { FALLBACK_PRODUCTS } from "./theme";

const PRODUCTS_QUERY = `*[_type == "product"] | order(order asc) {
  name,
  tagline,
  detail,
  status,
  href
}`;

/**
 * Returns the product list for the site.
 * - If Sanity isn't configured (no env vars set) -> hardcoded FALLBACK_PRODUCTS.
 * - If Sanity is configured but the request fails (network error, wrong
 *   project ID, dataset down, etc.) -> hardcoded FALLBACK_PRODUCTS.
 * - If Sanity responds but the dataset has zero product documents yet
 *   (e.g. Studio just set up, nothing entered) -> hardcoded FALLBACK_PRODUCTS.
 * - Only when Sanity is configured AND returns at least one product does
 *   the CMS content actually get used.
 * This means the site can never go blank because of a CMS problem.
 */
export async function getProducts() {
  if (!sanityConfigured) {
    return FALLBACK_PRODUCTS;
  }

  try {
    const products = await sanityClient.fetch(PRODUCTS_QUERY);
    if (!Array.isArray(products) || products.length === 0) {
      return FALLBACK_PRODUCTS;
    }
    return products;
  } catch (err) {
    console.error("[sanity] Failed to fetch products, using fallback content:", err.message);
    return FALLBACK_PRODUCTS;
  }
}
