import { T } from "@/lib/theme";

export default function Tag({ children }) {
  return (
    <span
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 11,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: T.gold,
        border: `1px solid ${T.gold}55`,
        padding: "4px 10px",
        borderRadius: 3,
      }}
    >
      {children}
    </span>
  );
}
