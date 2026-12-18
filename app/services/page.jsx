import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Enquiry from "@/components/Enquiry";
import { SERVICES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Professional Services",
  "Website development, software engineering, educational technology and scientific computing capabilities.",
  "/services",
);
export default function Services() {
  return (
    <>
      <PageIntro
        eyebrow="PROFESSIONAL SERVICES"
        title="The right thinking. The right tools."
        description="Bring us your challenge. We’ll help define the problem, explore the options and agree a practical scope for the work ahead."
      />
      <section className="section">
        <div className="container">
          <div className="capabilities-grid">
            {SERVICES.map((s) => (
              <article className="service-card" key={s.slug}>
                <p className="eyebrow">{s.category}</p>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <Link className="text-link" href={"/services/" + s.slug}>
                  Discuss this capability <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
          <p className="catalogue-note">
            Capabilities are scoped individually. Availability, deliverables,
            timelines and support terms are confirmed in a project discussion.
          </p>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
