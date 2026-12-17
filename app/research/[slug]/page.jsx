import { notFound } from "next/navigation";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Enquiry from "@/components/Enquiry";
import { RESEARCH } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return RESEARCH.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({ params }) {
  params = await params;
  const r = RESEARCH.find((r) => r.slug === params.slug);
  return r ? pageMetadata(r.name, r.summary, "/research/" + r.slug) : {};
}
export default async function ResearchDetail({ params }) {
  params = await params;
  const r = RESEARCH.find((r) => r.slug === params.slug);
  if (!r) notFound();
  return (
    <>
      <PageIntro eyebrow={r.category} title={r.name} description={r.summary}>
        <span className="badge">{r.status}</span>
      </PageIntro>
      <section className="section">
        <div className="container">
          <Link className="back-link" href="/research">
            ← All research directions
          </Link>
          <div className="detail-layout">
            <div className="prose">
              <h2>The direction</h2>
              <p>{r.description}</p>
              <h2>Areas of interest</h2>
              <ul>
                {r.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="detail-notice">
                This page describes ongoing work or exploratory interests. It
                does not establish a publication, validated experimental result
                or commercial offering.
              </div>
            </div>
            <aside className="detail-aside">
              <p className="eyebrow">COLLABORATION</p>
              <h3>Explore a shared question.</h3>
              <p>
                Discuss computational research, scientific software or
                educational technology ideas.
              </p>
              <Link
                className="button button-navy"
                href={"/contact?topic=" + encodeURIComponent(r.name)}
              >
                Discuss research ↗
              </Link>
              {r.href && (
                <a
                  className="button"
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore prototype ↗
                </a>
              )}
            </aside>
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
