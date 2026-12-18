import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Documentation & Resources",
  "Find platform overviews and request technical documentation from A-Factor.",
  "/docs",
);
export default function Docs() {
  return (
    <>
      <PageIntro
        eyebrow="RESOURCES"
        title="A useful place to start."
        description="Explore platform overviews, understand project context and ask for the technical information relevant to your needs."
      />
      <section className="section">
        <div className="container">
          <div className="capabilities-grid">
            {[
              [
                "Platform overviews",
                "Find each product’s purpose, intended audience and current development category.",
                "/products",
                "Explore products",
              ],
              [
                "Project context",
                "Read about demonstrations, design concepts and research prototypes.",
                "/portfolio",
                "View project notes",
              ],
              [
                "Technical enquiries",
                "Detailed setup guides, integration requirements and support material can be discussed directly.",
                "/contact?topic=Documentation",
                "Request documentation",
              ],
            ].map(([title, body, href, label]) => (
              <article className="service-card" key={title}>
                <p className="eyebrow">RESOURCE GUIDE</p>
                <h3>{title}</h3>
                <p>{body}</p>
                <Link className="text-link" href={href}>
                  {label} ↗
                </Link>
              </article>
            ))}
          </div>
          <div className="detail-notice">
            A consolidated public API reference and downloadable product manuals
            are not currently published here. Individual platforms may provide
            their own documentation.
          </div>
        </div>
      </section>
    </>
  );
}
