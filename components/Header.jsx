"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Seal from "./Seal";
import { T, NAV } from "@/lib/theme";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Only the Home page has a dark hero directly behind the header at the
  // top of the page — that's the only page where a transparent header with
  // light text makes sense before scrolling. Every other page starts on a
  // cream background, so the header must be solid/dark-text from the start
  // or it becomes invisible (cream text on a cream page).
  const isHome = pathname === "/";
  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: solid ? T.cream : "transparent",
        borderBottom: solid ? `1px solid ${T.navy}18` : "1px solid transparent",
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between" style={{ padding: "16px 24px" }}>
        <Link
          href="/"
          className="afactor-link"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "Fraunces, serif",
            fontWeight: 600,
            fontSize: 18,
            color: solid ? T.navy : T.cream,
            textDecoration: "none",
          }}
        >
          <Seal size={30} spin={false} />
          A-Factor EdTech Solutions
        </Link>

        <nav className="hidden md:flex items-center" style={{ gap: 28 }}>
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className="afactor-link"
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: solid ? T.navy : T.cream,
                  opacity: active ? 1 : 0.7,
                  borderBottom: active ? `2px solid ${T.gold}` : "2px solid transparent",
                  paddingBottom: 4,
                  textDecoration: "none",
                }}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <button
          className="md:hidden afactor-link"
          onClick={() => setMenuOpen((v) => !v)}
          style={{
            background: "none",
            border: `1px solid ${solid ? T.navy : T.cream}55`,
            borderRadius: 6,
            padding: "6px 10px",
            color: solid ? T.navy : T.cream,
            cursor: "pointer",
          }}
        >
          Menu
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col" style={{ background: T.navy, padding: "12px 24px 20px" }}>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: "10px 0",
                color: T.cream,
                fontSize: 15,
                textDecoration: "none",
              }}
            >
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}