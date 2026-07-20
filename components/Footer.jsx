import Link from "next/link";
import Seal from "./Seal";
import { T, NAV } from "@/lib/theme";

export default function Footer() {
  return (
    <footer style={{ background: T.navyDeep, color: `${T.cream}CC`, padding: "56px 24px 28px" }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between" style={{ gap: 40 }}>
        <div style={{ maxWidth: 320 }}>
          <div className="flex items-center" style={{ gap: 10, marginBottom: 14 }}>
            <Seal size={26} spin={false} />
            <span style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 15, color: T.cream }}>
              A-Factor EdTech Solutions
            </span>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.75 }}>
            Building the digital infrastructure of African education — one product at a time.
          </p>
        </div>

        <div className="flex flex-wrap" style={{ gap: 48 }}>
          <div>
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.08em", color: T.gold, marginBottom: 12 }}>
              COMPANY
            </p>
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="afactor-link"
                style={{ display: "block", color: T.cream, opacity: 0.8, fontSize: 13, padding: "4px 0", textDecoration: "none" }}
              >
                {n.label}
              </Link>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.08em", color: T.gold, marginBottom: 12 }}>
              RESOURCES
            </p>
            <Link href="/docs" className="afactor-link" style={{ display: "block", color: T.cream, opacity: 0.8, fontSize: 13, padding: "4px 0", textDecoration: "none" }}>
              Documentation
            </Link>
            <Link href="/legal" className="afactor-link" style={{ display: "block", color: T.cream, opacity: 0.8, fontSize: 13, padding: "4px 0", textDecoration: "none" }}>
              Legal & Compliance
            </Link>
          </div>
        </div>
      </div>
      <div style={{ borderTop: `1px solid ${T.cream}22`, marginTop: 40, paddingTop: 20 }}>
        <p style={{ fontSize: 12, opacity: 0.55, textAlign: "center" }}>
          © {new Date().getFullYear()} A-Factor EdTech Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
