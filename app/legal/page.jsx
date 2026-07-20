import Tag from "@/components/Tag";
import { T } from "@/lib/theme";

export const metadata = { title: "Legal & Compliance — A-Factor EdTech Solutions" };

export default function Legal() {
  return (
    <section style={{ padding: "160px 24px 100px", background: T.cream, minHeight: "70vh" }}>
      <div className="max-w-2xl mx-auto">
        <Tag>Legal & Compliance</Tag>
        <h1
          style={{
            fontFamily: "Fraunces, serif",
            fontWeight: 600,
            fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)",
            color: T.navy,
            margin: "16px 0 20px",
          }}
        >
          Legal &amp; Compliance
        </h1>
        <p style={{ fontSize: 15, lineHeight: 1.8, color: `${T.ink}CC` }}>
          Company registration details, terms of service, and privacy policy for A-Factor
          EdTech Solutions will be published here once finalized.
        </p>
      </div>
    </section>
  );
}
