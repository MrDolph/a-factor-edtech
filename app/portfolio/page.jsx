import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import Enquiry from "@/components/Enquiry";
import { PORTFOLIO } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Portfolio",
  "Explore website demonstrations, independent design concepts and research software from A-Factor.",
  "/portfolio",
);
export default function Portfolio() {
  return (
    <>
      <PageIntro
        eyebrow="SELECTED PROJECTS"
        title="Work with a story behind it."
        description="A selection of websites, concepts and technical prototypes. Explore what each project set out to address and how it was approached."
      />
      <section className="section">
        <div className="container">
          <div className="project-grid">
            {PORTFOLIO.map((p) => (
              <ProjectCard project={p} key={p.slug} />
            ))}
          </div>
          <p className="catalogue-note">
            Graphics are illustrative, not project screenshots. Demonstrations
            and independent concepts are identified explicitly; no unverified
            client outcomes are claimed.
          </p>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
