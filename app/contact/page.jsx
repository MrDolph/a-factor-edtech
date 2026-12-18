import PageIntro from "@/components/PageIntro";
import WhatsAppLink from "@/components/WhatsAppLink";
import { COMPANY } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Contact",
  "Discuss a software project, educational platform, technical question or research collaboration with A-Factor.",
  "/contact",
);
const topics = [
  [
    "Project enquiry",
    "Tell us about your organisation, the problem you want to solve and any timing or scope considerations.",
  ],
  [
    "Product & technical questions",
    "Include the platform name and a brief description of what you need help with. Never email passwords or private records.",
  ],
  [
    "Research collaboration",
    "Share your research direction and where computational or software expertise could help.",
  ],
  [
    "Partnerships & training",
    "Discuss a potential collaboration, workshop or practical learning opportunity.",
  ],
];
export default async function Contact({ searchParams }) {
  searchParams = await searchParams;
  const topic =
    typeof searchParams?.topic === "string"
      ? searchParams.topic.slice(0, 120)
      : "Project enquiry";
  return (
    <>
      <PageIntro
        eyebrow="START A CONVERSATION"
        title="What do you have in mind?"
        description="A new idea, a technical challenge or a question worth exploring — we’d like to hear about it."
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">EMAIL THE TEAM</p>
            <a
              className="contact-address"
              href={
                "mailto:" +
                COMPANY.email +
                "?subject=" +
                encodeURIComponent("A-Factor: " + topic)
              }
            >
              {COMPANY.email}
            </a>
            <p className="section-description">
              Email us with a little context about your project or question.
              We’ll discuss requirements and availability before agreeing the
              next steps.
            </p>
            <div className="detail-notice">
              This link opens your email application. No enquiry is sent
              automatically, and this website does not collect form submissions.
            </div>
            <div className="whatsapp-contact-panel">
              <p className="eyebrow">PREFER A QUICK CONVERSATION?</p>
              <WhatsAppLink />
              <p className="whatsapp-number">{COMPANY.whatsappDisplay}</p>
              <p>
                WhatsApp opens with a suggested message. Review and send it when
                you’re ready.
              </p>
            </div>
            <p className="catalogue-note">
              Based in Nigeria. Open to conversations with institutions,
              businesses, researchers and individual learners.
            </p>
          </div>
          <div className="contact-types">
            {topics.map(([title, body]) => (
              <a
                className="contact-type"
                key={title}
                href={
                  "mailto:" +
                  COMPANY.email +
                  "?subject=" +
                  encodeURIComponent("A-Factor: " + title)
                }
              >
                <h3>
                  {title} <span aria-hidden="true">↗</span>
                </h3>
                <p>{body}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
