import { useMemo, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import type { Project } from "../data";
import { useContent } from "../content";
import { Section } from "./Section";
import { ProjectTile } from "./ProjectTile";

type Filter = string;
type Props = { onOpen: (p: Project) => void };

export function Projects({ onOpen }: Props) {
  const { projects } = useContent();
  const categories = useMemo<Filter[]>(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section id="projects" kicker="Selected work" title={<>Things I've <em>built</em></>}>
      <div className="filters reveal" role="tablist">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            className={`filter ${filter === c ? "active" : ""}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="project-grid" key={filter}>
        {shown.map((p, i) => (
          <button key={p.title} className="project fade-in" style={{ animationDelay: `${i * 50}ms` }} onClick={() => onOpen(p)}>
            <div className="project-visual">
              <ProjectTile project={p} compact showCount />
              <span className="project-open">View details <FiArrowUpRight /></span>
            </div>
            <div className="project-meta">
              <div className="project-top">
                <h3>{p.title}</h3>
                {p.status && <span className="status">{p.status}</span>}
              </div>
              <p>{p.desc}</p>
              <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </div>
          </button>
        ))}
      </div>
    </Section>
  );
}
