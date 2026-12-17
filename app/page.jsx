import Link from "next/link";
import Seal from "@/components/Seal";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import ProjectCard from "@/components/ProjectCard";
import Enquiry from "@/components/Enquiry";
import { getProducts } from "@/lib/data";
import { SERVICES, PORTFOLIO, RESEARCH } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Software, Education & Research",
  "Practical software, digital learning platforms, web development and research-driven technology from A-Factor EdTech Solutions.",
  "/",
);
export const revalidate = 60;
export default async function Home() {
  const products = await getProducts();
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">EDUCATION · TECHNOLOGY · INNOVATION</p>
            <h1>
              Engineering
              <br />
              possibility.
              <br />
              <em>Building what’s next.</em>
            </h1>
            <p className="hero-description">
              Software that solves real problems. Learning that opens doors.
              Research that moves ideas forward.
            </p>
            <div className="hero-actions">
              <Link className="button button-gold" href="/products">
                Explore our solutions <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-outline" href="/portfolio">
                View our work <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <p className="hero-footnote">
              INDEPENDENT THINKING. PRACTICAL TECHNOLOGY.
            </p>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="orbit third" />
            <div className="orbit" />
            <div className="orbit second" />
            <div className="hero-emblem">
              <Seal size={245} spin={false} />
            </div>
            <div className="orbit-card one">
              <span>01 / SOFTWARE</span>
              <strong>Built for purpose.</strong>
            </div>
            <div className="orbit-card two">
              <span>02 / EDUCATION</span>
              <strong>Designed to empower.</strong>
            </div>
            <div className="orbit-card three">
              <i className="status-dot" />
              <strong>03 / RESEARCH & INNOVATION</strong>
            </div>
          </div>
        </div>
      </section>
      <div className="capability-strip">
        <div className="container">
          <span>ONE COMPANY. CONNECTED CAPABILITIES.</span>
          <span>SOFTWARE ENGINEERING</span>
          <b className="strip-divider" aria-hidden="true">
            /
          </b>
          <span>EDUCATIONAL TECHNOLOGY</span>
          <b className="strip-divider" aria-hidden="true">
            /
          </b>
          <span>RESEARCH & INNOVATION</span>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="OUR PRODUCTS & PLATFORMS"
            title={
              <>
                Ideas turned into
                <br />
                useful things.
              </>
            }
            description="Purpose-built platforms for institutions, learners and professionals. Each one begins with a real problem worth solving."
            href="/products"
            linkLabel="Discover all platforms"
          />
          <div className="product-grid">
            {products.slice(0, 3).map((p, i) => (
              <ProductCard key={p.href} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="HOW WE CAN HELP"
            title="Your ambition. Our capabilities."
            description="From the first conversation to a working solution, we connect technical thinking with the needs of your organisation."
            href="/services"
            linkLabel="Explore our services"
          />
          <div className="capabilities-grid">
            {SERVICES.map((s) => (
              <article className="service-card" key={s.slug}>
                <p className="eyebrow">{s.category}</p>
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <Link href={"/services/" + s.slug} className="text-link">
                  Explore capability <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title={
              <>
                A little less talk.
                <br />A little more built.
              </>
            }
            description="Web experiences and research software, with the context behind each project."
            href="/portfolio"
            linkLabel="View portfolio"
          />
          <div className="project-grid">
            {[PORTFOLIO[2], PORTFOLIO[3]].map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="catalogue-note">
            Project graphics are illustrations. FECAE is an independent concept;
            CertiVerf is a research prototype.
          </p>
        </div>
      </section>
      <section className="section research-band">
        <div className="container">
          <div className="research-layout">
            <div>
              <SectionHeading
                eyebrow="RESEARCH & INNOVATION"
                title={
                  <>
                    Curiosity is part
                    <br />
                    of the process.
                  </>
                }
                description="Our work connects software engineering with physics, scientific computing and the exploration of emerging technologies."
              />
              <Link className="text-link" href="/research">
                Explore our research <span aria-hidden="true">↗</span>
              </Link>
              <div className="research-graphic" aria-hidden="true">
                <div />
                <span />
                <small>ASK. MODEL. EXPLORE.</small>
              </div>
            </div>
            <div className="research-list">
              {RESEARCH.map((r) => (
                <Link
                  className="research-row"
                  key={r.slug}
                  href={"/research/" + r.slug}
                >
                  <div>
                    <h3>{r.name}</h3>
                    <p>{r.status}</p>
                  </div>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="container about-layout">
          <SectionHeading
            eyebrow="THE COMPANY BEHIND THE WORK"
            title={
              <>
                Rooted in education.
                <br />
                Driven by possibility.
              </>
            }
          />
          <div className="about-copy">
            <p>
              A-Factor EdTech Solutions brings together software development,
              educational technology and research to build practical tools for
              people and organisations.
            </p>
            <p>
              Founded by Fatai Olalekan Dawodu, a software engineer, physicist
              and educator, our approach starts with understanding the problem —
              then building something useful.
            </p>
            <Link className="text-link" href="/about">
              Get to know A-Factor <span aria-hidden="true">↗</span>
            </Link>
            <div className="about-note">
              EDUCATION AT OUR CORE. ENGINEERING IN OUR APPROACH.
            </div>
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
