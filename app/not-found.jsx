import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">404 / A DIFFERENT DIRECTION</p>
        <h1 style={{ fontSize: "clamp(40px,6vw,70px)", margin: "22px 0" }}>
          This page is still
          <br />
          an undiscovered possibility.
        </h1>
        <p className="section-description">
          The page may have moved, or the address may be incomplete. Let’s get
          you back to familiar ground.
        </p>
        <div className="hero-actions">
          <Link className="button button-navy" href="/">
            Back to home ↗
          </Link>
          <Link className="button" href="/products">
            Explore our platforms ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
