"use client";

import { useEffect, useState } from "react";
import { T } from "@/lib/theme";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
        })
      }
      aria-label="Back to top"
      className="afactor-btn"
      style={{
        position: "fixed",
        bottom: "calc(88px + env(safe-area-inset-bottom, 0px))",
        right: 24,
        width: 46,
        height: 46,
        borderRadius: "50%",
        background: T.navy,
        border: `1px solid ${T.gold}66`,
        color: T.gold,
        fontSize: 18,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 24px -8px rgba(5,13,26,0.5)",
        zIndex: 50,
      }}
    >
      ↑
    </button>
  );
}
