import Link from "next/link";
export default function ProductCard({ product: p, index = 0 }) {
  return (
    <article className="product-card">
      <div className="product-top">
        <span
          className={"product-icon icon-" + (p.accent || "blue")}
          aria-hidden="true"
        >
          {["AS", "ST", "Aa", "EV", "CV", "AC"][index % 6]}
        </span>
        <span className="badge">{p.status}</span>
      </div>
      <p className="eyebrow">{p.category || "A-Factor platform"}</p>
      <h3>{p.name}</h3>
      <p>{p.detail}</p>
      <div className="card-bottom">
        {p.slug ? (
          <Link href={"/products/" + p.slug}>Explore platform ↗</Link>
        ) : (
          <span>Explore platform</span>
        )}
        <a
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"Visit " + p.name + " (opens in a new tab)"}
        >
          Visit site ↗
        </a>
      </div>
    </article>
  );
}
