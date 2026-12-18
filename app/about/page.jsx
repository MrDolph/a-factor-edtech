import PageIntro from "@/components/PageIntro";
import Enquiry from "@/components/Enquiry";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "About A-Factor",
  "A-Factor connects software engineering, educational technology and research, founded by Fatai Olalekan Dawodu.",
  "/about",
);
export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="ABOUT A-FACTOR"
        title="Education at heart. Engineering in practice."
        description="We bring software, science and education together to develop practical technology for institutions, businesses and individuals."
      />
      <section className="section">
        <div className="container">
          <div className="about-layout">
            <div className="prose">
              <h2>Built on a connected perspective.</h2>
              <p>
                A-Factor EdTech Solutions is a multidisciplinary technology
                company with an educational foundation. Our work spans digital
                learning platforms, school information systems, websites, custom
                software and research-driven prototypes.
              </p>
              <p>
                We believe a useful solution starts with understanding the
                people, information and processes involved. That perspective
                guides how we approach a school platform, a company website or a
                scientific computing workflow.
              </p>
              <h2>Our mission</h2>
              <p>
                To build practical software and learning experiences that help
                people and organisations work, learn and explore more
                effectively.
              </p>
              <h2>Our vision</h2>
              <p>
                A future where accessible technology and scientific thinking
                open more possibilities for education, business and society.
              </p>
            </div>
            <aside className="founder-panel">
              <div className="founder-monogram" aria-hidden="true">
                FD
              </div>
              <p className="eyebrow">MEET THE FOUNDER</p>
              <h2>Fatai Olalekan Dawodu</h2>
              <p>Software engineer. Physicist. Educator.</p>
              <p>
                An Assistant Lecturer at Augustine University, Fatai brings
                together teaching, computational physics and hands-on software
                development. His research interests include computational
                materials science and blockchain-based credential verification.
              </p>
              <a
                className="text-link"
                href="https://mrdof-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore his professional portfolio ↗
              </a>
            </aside>
          </div>
          <div className="values-grid">
            {[
              [
                "Practical purpose",
                "Start with a real need. Choose tools and approaches that fit the problem.",
              ],
              [
                "Careful engineering",
                "Value clarity, maintainability and accessibility throughout the work.",
              ],
              [
                "Continuous inquiry",
                "Stay curious, test assumptions and distinguish evidence from aspiration.",
              ],
            ].map(([title, body]) => (
              <article className="value-item" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
