import Link from "next/link";
import ProjectArt from "./ProjectArt";
export default function ProjectCard({ project: p }) {
  return (
    <article className="project-card">
      <Link href={"/portfolio/" + p.slug} aria-label={"Read about " + p.name}>
        <ProjectArt kind={p.art} label={p.name} />
      </Link>
      <div className="project-meta">
        <span className="eyebrow">{p.category}</span>
        <span className="badge">{p.status}</span>
      </div>
      <h3>
        <Link href={"/portfolio/" + p.slug}>
          {p.name} <span aria-hidden="true">↗</span>
        </Link>
      </h3>
      <p>{p.summary}</p>
    </article>
  );
}
