"use client";
import Link from "next/link";
export default function ErrorPage({ reset }) {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">SOMETHING INTERRUPTED THIS PAGE</p>
        <h1 style={{ fontSize: 44, margin: "20px 0" }}>
          Let’s try that again.
        </h1>
        <p className="section-description">
          We couldn’t finish loading this page. You can retry or return to the
          homepage.
        </p>
        <div className="hero-actions">
          <button className="button button-navy" onClick={() => reset()}>
            Try again
          </button>
          <Link className="button" href="/">
            Back to home ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
