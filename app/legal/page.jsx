import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Legal & Privacy Information",
  "Website information, external platform notices and contact guidance for A-Factor.",
  "/legal",
);
export default function Legal() {
  return (
    <>
      <PageIntro
        eyebrow="LEGAL & PRIVACY"
        title="Clarity matters."
        description="A few important notes about this corporate website, its links and the information presented here."
      />
      <section className="section">
        <div className="container detail-layout">
          <div className="prose">
            <h2>About this website</h2>
            <p>
              This is the corporate information website for A-Factor EdTech
              Solutions. Product descriptions and demonstrations explain areas
              of work; project scope, availability and terms are agreed
              separately.
            </p>
            <h2>Contact and information handling</h2>
            <p>
              Email links open your email application. WhatsApp links open the
              external WhatsApp service with a suggested message that you choose
              whether to send. This website has no enquiry submission form.
              Avoid sending passwords, confidential academic records or other
              sensitive information in an initial enquiry.
            </p>
            <h2>External platforms</h2>
            <p>
              Product, demonstration and professional profile links take you to
              separate websites. Those services may have their own terms,
              privacy practices and availability.
            </p>
            <h2>Research and concepts</h2>
            <p>
              Research interests, prototypes and independent concepts are
              labelled as such. They should not be interpreted as commercial
              validation, an awarded contract or a published research finding.
            </p>
            <h2>Formal documentation</h2>
            <p>
              Complete company policy documents and registration details are not
              published here. Request applicable project terms or privacy
              information before sharing sensitive data or entering an
              agreement.
            </p>
          </div>
          <aside className="detail-aside">
            <p className="eyebrow">NEED A CLARIFICATION?</p>
            <h3>Ask us directly.</h3>
            <p>
              For questions about a platform, proposed engagement or information
              handling, contact the team.
            </p>
            <Link
              className="button button-navy"
              href="/contact?topic=Legal%20and%20privacy"
            >
              Contact A-Factor ↗
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
