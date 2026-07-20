import Tag from "@/components/Tag";
import { T } from "@/lib/theme";
import { getProducts } from "@/lib/data";

export const metadata = { title: "Products — A-Factor EdTech Solutions" };
export const revalidate = 60;

export default async function Products() {
  const PRODUCTS = await getProducts();
  return (
    <section style={{ padding: "160px 24px 100px", background: T.cream, minHeight: "70vh" }}>
      <div className="max-w-6xl mx-auto">
        <Tag>Our Products</Tag>
        <h1
          style={{
            fontFamily: "Fraunces, serif",
            fontWeight: 600,
            fontSize: "clamp(2rem, 4vw, 2.8rem)",
            color: T.navy,
            margin: "16px 0 48px",
          }}
        >
          Every product, one company standard.
        </h1>
        <div className="flex flex-col" style={{ gap: 24 }}>
          {PRODUCTS.map((p) => (
            <div
              key={p.name}
              style={{
                background: "#fff",
                border: `1px solid ${T.navy}14`,
                borderRadius: 12,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
              className="md:flex-row md:items-center md:justify-between"
            >
              <div style={{ maxWidth: 640 }}>
                <div className="flex items-center" style={{ gap: 12, marginBottom: 8 }}>
                  <h3 style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 22, color: T.navy }}>
                    {p.name}
                  </h3>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: "'IBM Plex Mono', monospace",
                      color: p.status === "Live" ? T.blueSteel : T.gold,
                      border: `1px solid ${p.status === "Live" ? T.blueSteel : T.gold}55`,
                      borderRadius: 3,
                      padding: "2px 6px",
                    }}
                  >
                    {p.status.toUpperCase()}
                  </span>
                </div>
                <p style={{ fontSize: 14, fontWeight: 600, color: T.blueSteel, marginBottom: 6 }}>
                  {p.tagline}
                </p>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: `${T.ink}CC` }}>{p.detail}</p>
              </div>
              {p.href !== "#" && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="afactor-link"
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: T.navy,
                    border: `1px solid ${T.navy}33`,
                    borderRadius: 6,
                    padding: "10px 18px",
                    whiteSpace: "nowrap",
                    marginTop: 8,
                    textDecoration: "none",
                  }}
                >
                  Visit Live Site →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
