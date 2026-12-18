import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Enquiry from "@/components/Enquiry";
import { RESEARCH } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Research & Innovation",
  "Computational materials, energy, blockchain verification and intelligent learning research directions.",
  "/research",
);
export default function Research() {
  return (
    <>
      <PageIntro
        eyebrow="RESEARCH & INNOVATION"
        title="Better questions. New possibilities."
        description="Our research direction connects computational physics, software engineering and education. Here are the questions and technologies we are exploring."
      />
      <section className="section">
        <div className="container">
          <div className="project-grid">
            {RESEARCH.map((r) => (
              <article className="service-card" key={r.slug}>
                <p className="eyebrow">{r.category}</p>
                <h3>{r.name}</h3>
                <p>{r.description}</p>
                <p className="catalogue-note">{r.status}</p>
                <Link href={"/research/" + r.slug} className="text-link">
                  Explore this direction <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="detail-notice">
            These are research activities and interests. Listing an area does
            not imply a published result, experimentally validated finding,
            institutional partnership or commercially available product.
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
