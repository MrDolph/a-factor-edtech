import { notFound } from "next/navigation";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Enquiry from "@/components/Enquiry";
import { SERVICES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }) {
  params = await params;
  const s = SERVICES.find((s) => s.slug === params.slug);
  return s ? pageMetadata(s.name, s.summary, "/services/" + s.slug) : {};
}
export default async function Service({ params }) {
  params = await params;
  const s = SERVICES.find((s) => s.slug === params.slug);
  if (!s) notFound();
  return (
    <>
      <PageIntro eyebrow={s.category} title={s.name} description={s.summary} />
      <section className="section">
        <div className="container">
          <Link className="back-link" href="/services">
            ← All services
          </Link>
          <div className="detail-layout">
            <div className="prose">
              <h2>From challenge to useful solution.</h2>
              <p>{s.description}</p>
              <h2>What we can explore</h2>
              <ul>
                {s.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <h2>Who we work with</h2>
              <p>{s.audience}</p>
              <h2>Tools & approach</h2>
              <p>{s.technologies}</p>
            </div>
            <aside className="detail-aside">
              <p className="eyebrow">START WITH A CONVERSATION</p>
              <h3>Tell us what you have in mind.</h3>
              <p>
                We’ll discuss requirements, availability and a suitable delivery
                scope before any commitment.
              </p>
              <Link
                className="button button-navy"
                href={"/contact?topic=" + encodeURIComponent(s.name)}
              >
                Enquire about this service ↗
              </Link>
            </aside>
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
