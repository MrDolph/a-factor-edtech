export default function ProjectArt({ kind = "terrain", label }) {
  return (
    <div
      className={"project-art art-" + kind}
      role="img"
      aria-label={
        label + " — illustrative project graphic, not a website screenshot"
      }
    >
      <div className="art-orbit" />
      <div className="art-window">
        <div className="art-toolbar">
          <i />
          <i />
          <i />
        </div>
        <div className="art-content">
          <span className="art-caption">
            {kind === "campus"
              ? "INSTITUTIONAL EXPERIENCE"
              : kind === "chain"
                ? "VERIFIABLE BY DESIGN"
                : kind === "leaf"
                  ? "ENVIRONMENT & WELLBEING"
                  : "BUILT FOR THE REAL WORLD"}
          </span>
          <div className="art-line" />
          <div className="art-line short" />
          <div className="art-grid">
            <b />
            <b />
            <b />
          </div>
        </div>
      </div>
      <span className="art-label">
        {kind === "chain" ? "RESEARCH / SOFTWARE" : "WEB / EXPERIENCE"}
      </span>
    </div>
  );
}
