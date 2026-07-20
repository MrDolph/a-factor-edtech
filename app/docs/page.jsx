import Tag from "@/components/Tag";
import { T } from "@/lib/theme";

export const metadata = { title: "Documentation — A-Factor EdTech Solutions" };

export default function Docs() {
  return (
    <section style={{ padding: "160px 24px 100px", background: T.cream, minHeight: "70vh" }}>
      <div className="max-w-2xl mx-auto">
        <Tag>Documentation</Tag>
        <h1
          style={{
            fontFamily: "Fraunces, serif",
            fontWeight: 600,
            fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)",
            color: T.navy,
            margin: "16px 0 20px",
          }}
        >
          Documentation
        </h1>
        <p style={{ fontSize: 15, lineHeight: 1.8, color: `${T.ink}CC` }}>
          Project and product documentation — technical references, API notes, and system
          overviews for A-Factor EdTech Solutions&apos; products — will be published here.
        </p>
      </div>
    </section>
  );
}
