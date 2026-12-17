import Link from "next/link";
import Seal from "./Seal";
import { COMPANY, NAV } from "@/lib/content";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <Seal size={44} spin={false} />
              <span>
                A-FACTOR<small>EDTECH SOLUTIONS</small>
              </span>
            </Link>
            <p>
              Software. Education. Research.
              <br />
              Practical technology. Lasting possibilities.
            </p>
            <a href={"mailto:" + COMPANY.email}>{COMPANY.email}</a>
          </div>
          <div>
            <p className="eyebrow">EXPLORE</p>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </div>
          <div>
            <p className="eyebrow">LET’S CONNECT</p>
            <Link href="/contact">Project enquiries</Link>
            <Link href="/contact?topic=research">Research collaboration</Link>
            <a
              href="https://mrdof-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Founder’s portfolio ↗
            </a>
          </div>
          <div>
            <p className="eyebrow">RESOURCES</p>
            <Link href="/docs">Documentation</Link>
            <Link href="/legal">Legal & privacy</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} A-Factor EdTech Solutions.</span>
          <span>Built with purpose. Based in Nigeria.</span>
        </div>
      </div>
    </footer>
  );
}
