import Tag from "@/components/Tag";
import { T } from "@/lib/theme";

export const metadata = { title: "About — A-Factor EdTech Solutions" };

export default function About() {
  return (
    <section style={{ padding: "160px 24px 100px", background: T.cream, minHeight: "70vh" }}>
      <div className="max-w-4xl mx-auto">
        <Tag>About the Company</Tag>
        <h1
          style={{
            fontFamily: "Fraunces, serif",
            fontWeight: 600,
            fontSize: "clamp(2rem, 4vw, 2.8rem)",
            color: T.navy,
            margin: "16px 0 28px",
          }}
        >
          A Nigerian EdTech company, built product by product.
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: `${T.ink}DD`, marginBottom: 20 }}>
          A-Factor EdTech Solutions started from a simple observation: African schools and
          students need software built for how they actually operate — not adapted from
          tools designed elsewhere. What began as individual projects has grown into a
          company with a portfolio of live products serving hundreds of institutions and
          thousands of individual users.
        </p>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: `${T.ink}DD`, marginBottom: 44 }}>
          The company is led by{" "}
          <a
            href="https://mrdof-portfolio.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="afactor-link"
            style={{ color: T.blueSteel, fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 }}
          >
            Fatai Olalekan Dawodu
          </a>
          , a fullstack software engineer and university lecturer, combining hands-on
          classroom experience with production engineering practice across every product
          the company builds.
        </p>
        <div className="grid md:grid-cols-3" style={{ gap: 20 }}>
          {[
            ["Founded on", "Practical EdTech needs in Nigerian schools"],
            ["Focus areas", "School operations, AI writing, credential verification"],
            ["Registration", "Nigerian company (CAC registration in progress)"],
          ].map(([k, v]) => (
            <div key={k} style={{ background: "#fff", border: `1px solid ${T.navy}14`, borderRadius: 10, padding: 20 }}>
              <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: T.gold, letterSpacing: "0.08em", marginBottom: 8 }}>
                {k.toUpperCase()}
              </p>
              <p style={{ fontSize: 14, color: T.navy, lineHeight: 1.5 }}>{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
