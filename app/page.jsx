import Link from "next/link";
import Seal from "@/components/Seal";
import Tag from "@/components/Tag";
import { T } from "@/lib/theme";
import { getProducts } from "@/lib/data";

// Re-check Sanity periodically so new products show up without a redeploy,
// without hitting the CMS on every single request.
export const revalidate = 60;

export default async function Home() {
  const PRODUCTS = await getProducts();
  return (
    <>
      {/* HERO */}
      <section
        style={{
          background: `radial-gradient(120% 100% at 15% 0%, ${T.navyLight} 0%, ${T.navy} 45%, ${T.navyDeep} 100%)`,
          color: T.cream,
          paddingTop: 160,
          paddingBottom: 120,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: -60, right: -60, opacity: 0.9 }}>
          <Seal size={280} />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative afactor-rise">
          <Tag>A-Factor EdTech Solutions</Tag>
          <h1
            style={{
              fontFamily: "Fraunces, serif",
              fontWeight: 500,
              fontStyle: "italic",
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              lineHeight: 1.08,
              margin: "22px 0 20px",
              maxWidth: 720,
            }}
          >
            Building the digital infrastructure of African education.
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.7, maxWidth: 560, color: `${T.cream}CC` }}>
            A-Factor EdTech Solutions designs and operates software for schools, students,
            and professionals — from school management systems already trusted by hundreds
            of institutions, to AI writing tools and verifiable digital credentials.
          </p>
          <div className="flex flex-wrap" style={{ gap: 14, marginTop: 36 }}>
            <Link
              href="/products"
              className="afactor-btn"
              style={{
                background: `linear-gradient(120deg, ${T.gold}, ${T.goldLight})`,
                color: T.navyDeep,
                borderRadius: 6,
                padding: "13px 26px",
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              View Our Products
            </Link>
            <Link
              href="/docs"
              className="afactor-btn"
              style={{
                background: "transparent",
                color: T.cream,
                border: `1px solid ${T.cream}55`,
                borderRadius: 6,
                padding: "13px 26px",
                fontWeight: 500,
                fontSize: 14,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Documentation
            </Link>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <section style={{ background: T.navyDeep, padding: "22px 24px" }}>
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between" style={{ gap: 16 }}>
          {["500+ Schools Served", "Multi-Product Portfolio", "Nigerian-Registered Company"].map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 12,
                letterSpacing: "0.08em",
                color: T.goldLight,
                opacity: 0.9,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section style={{ padding: "88px 24px", background: T.cream }}>
        <div className="max-w-6xl mx-auto">
          <Tag>What we build</Tag>
          <h2
            style={{
              fontFamily: "Fraunces, serif",
              fontWeight: 600,
              fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
              color: T.navy,
              margin: "16px 0 44px",
            }}
          >
            A portfolio of products, one standard of quality.
          </h2>
          <div className="grid md:grid-cols-3" style={{ gap: 24 }}>
            {PRODUCTS.map((p) => (
              <div
                key={p.name}
                className="afactor-card"
                style={{
                  background: "#fff",
                  border: `1px solid ${T.navy}14`,
                  borderRadius: 10,
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div className="flex items-center justify-between">
                  <h3 style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 20, color: T.navy }}>
                    {p.name}
                  </h3>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: "'IBM Plex Mono', monospace",
                      letterSpacing: "0.06em",
                      color: p.status === "Live" ? T.blueSteel : T.gold,
                      border: `1px solid ${p.status === "Live" ? T.blueSteel : T.gold}55`,
                      borderRadius: 3,
                      padding: "2px 6px",
                    }}
                  >
                    {p.status.toUpperCase()}
                  </span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 600, color: T.blueSteel }}>{p.tagline}</p>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: `${T.ink}CC` }}>{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION BAND */}
      <section
        style={{
          background: `linear-gradient(115deg, ${T.navy} 0%, ${T.blueSteel} 100%)`,
          color: T.cream,
          padding: "80px 24px",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            style={{
              fontFamily: "Fraunces, serif",
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              lineHeight: 1.4,
            }}
          >
            "Reliable software, built in Nigeria, for the way African schools and
            professionals actually work."
          </h2>
        </div>
      </section>
    </>
  );
}
