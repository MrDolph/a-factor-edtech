import { sanityClient } from "./sanity";
import { PRODUCTS } from "./content";
import { loadProducts } from "./product-content.mjs";
export const PRODUCTS_QUERY =
  '*[_type == "product"] | order(order asc) { name, tagline, detail, status, href }';
export async function getProducts() {
  return loadProducts(sanityClient, PRODUCTS, PRODUCTS_QUERY);
}
