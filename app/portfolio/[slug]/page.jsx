import { notFound } from "next/navigation";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import ProjectArt from "@/components/ProjectArt";
import Enquiry from "@/components/Enquiry";
import { PORTFOLIO } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return PORTFOLIO.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  params = await params;
  const p = PORTFOLIO.find((p) => p.slug === params.slug);
  return p ? pageMetadata(p.name, p.summary, "/portfolio/" + p.slug) : {};
}
export default async function Project({ params }) {
  params = await params;
  const p = PORTFOLIO.find((p) => p.slug === params.slug);
  if (!p) notFound();
  return (
    <>
      <PageIntro eyebrow={p.category} title={p.name} description={p.summary}>
        <span className="badge">{p.status}</span>
      </PageIntro>
      <section className="section">
        <div className="container">
          <Link className="back-link" href="/portfolio">
            ← All projects
          </Link>
          <div className="detail-layout">
            <div className="prose">
              <ProjectArt kind={p.art} label={p.name} />
              <p className="catalogue-note">
                Illustrative project graphic; not a screenshot of the
                demonstration.
              </p>
              <h2>The challenge</h2>
              <p>{p.problem}</p>
              <h2>The approach</h2>
              <p>{p.solution}</p>
              <h2>Project focus</h2>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <h2>Status & evidence</h2>
              <p>{p.note}</p>
            </div>
            <aside className="detail-aside">
              <p className="eyebrow">PROJECT STATUS</p>
              <h3>{p.status}</h3>
              <p className="eyebrow">TECHNOLOGIES</p>
              <p>{p.technologies}</p>
              <a
                className="button button-navy"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                View demonstration ↗
              </a>
              {p.secondaryHref && (
                <a
                  className="button"
                  href={p.secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WordPress demonstration ↗
                </a>
              )}
              <Link className="button" href="/contact">
                Discuss a similar project ↗
              </Link>
            </aside>
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
