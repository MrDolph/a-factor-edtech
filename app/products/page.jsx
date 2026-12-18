import PageIntro from "@/components/PageIntro";
import ProductCard from "@/components/ProductCard";
import Enquiry from "@/components/Enquiry";
import { getProducts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Products & Platforms",
  "Explore A-Factor platforms for school management, STEM, writing, examination services and credential verification.",
  "/products",
);
export const revalidate = 60;
export default async function Products() {
  const products = await getProducts();
  return (
    <>
      <PageIntro
        eyebrow="OUR PRODUCTS & PLATFORMS"
        title="Practical ideas. Purpose-built platforms."
        description="Tools for learning, working and managing what matters. Explore our platforms and the problems each one is designed to address."
      />
      <section className="section">
        <div className="container">
          <div className="product-grid">
            {products.map((p, i) => (
              <ProductCard key={p.href} product={p} index={i} />
            ))}
          </div>
          <p className="catalogue-note">
            Platform links are provided for exploration. Availability and
            release status vary; prototypes and products in development are
            labelled separately.
          </p>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
