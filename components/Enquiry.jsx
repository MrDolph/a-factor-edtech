import Link from "next/link";
export default function Enquiry() {
  return (
    <section className="enquiry">
      <div className="container enquiry-inner">
        <div>
          <p className="eyebrow">GOOD IDEAS START WITH A CONVERSATION</p>
          <h2>
            What could we build <em>together?</em>
          </h2>
          <p>
            Tell us about your challenge. Let’s find a practical way forward.
          </p>
        </div>
        <Link className="button button-gold" href="/contact">
          Start a conversation <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
