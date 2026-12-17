import { notFound } from "next/navigation";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Enquiry from "@/components/Enquiry";
import { PRODUCTS } from "@/lib/content";
import { getProducts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
export const revalidate = 60;
export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}
async function find(slug) {
  return (await getProducts()).find((p) => p.slug === slug);
}
export async function generateMetadata({ params }) {
  params = await params;
  const p = await find(params.slug);
  return p ? pageMetadata(p.name, p.detail, "/products/" + p.slug) : {};
}
export default async function Product({ params }) {
  params = await params;
  const p = await find(params.slug);
  if (!p) notFound();
  return (
    <>
      <PageIntro eyebrow={p.category} title={p.name} description={p.tagline}>
        <span className="badge">{p.status}</span>
      </PageIntro>
      <section className="section">
        <div className="container">
          <Link href="/products" className="back-link">
            ← All platforms
          </Link>
          <div className="detail-layout">
            <div className="prose">
              <h2>Built around a practical need.</h2>
              <p>{p.detail}</p>
              <h2>Platform focus</h2>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <h2>Who it is for</h2>
              <p>{p.audience}</p>
              {p.slug === "certiverf" && (
                <div className="detail-notice">
                  CertiVerf is a bounded research prototype. This listing does
                  not claim production institutional adoption or independently
                  validated stakeholder outcomes.
                </div>
              )}
            </div>
            <aside className="detail-aside">
              <p className="eyebrow">EXPLORE THE PLATFORM</p>
              <h3>{p.name}</h3>
              <p>
                Visit the external platform to explore its current experience.
                Availability and features may change.
              </p>
              <a
                className="button button-navy"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit platform ↗
              </a>
              <Link
                className="button"
                href={"/contact?topic=" + encodeURIComponent(p.name)}
              >
                Ask a question ↗
              </Link>
            </aside>
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
