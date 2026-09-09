import Tag from "@/components/Tag";
import { T } from "@/lib/theme";

export const metadata = { title: "Contact — A-Factor EdTech Solutions" };

export default function Contact() {
  return (
    <section style={{ padding: "160px 24px 100px", background: T.cream, minHeight: "70vh" }}>
      <div className="max-w-2xl mx-auto text-center">
        <Tag>Get in touch</Tag>
        <h1
          style={{
            fontFamily: "Fraunces, serif",
            fontWeight: 600,
            fontSize: "clamp(2rem, 4vw, 2.8rem)",
            color: T.navy,
            margin: "16px 0 20px",
          }}
        >
          Let&apos;s work together.
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: `${T.ink}CC`, marginBottom: 36 }}>
          For partnerships, institutional inquiries, or product questions, reach the
          A-Factor EdTech Solutions team directly.
        </p>
        <a
          href="mailto:hello@a-factoredtechsolutions.com.ng"
          className="afactor-link"
          style={{
            display: "inline-block",
            background: `linear-gradient(120deg, ${T.gold}, ${T.goldLight})`,
            color: T.navyDeep,
            fontWeight: 600,
            fontSize: 14,
            padding: "13px 28px",
            borderRadius: 6,
            textDecoration: "none",
          }}
        >
          hello@a-factoredtechsolutions.com.ng
        </a>
      </div>
    </section>
  );
}
