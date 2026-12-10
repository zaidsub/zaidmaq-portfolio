import { useMemo, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects, type ProjectCategory } from "../data";
import { Section } from "./Section";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const categories = useMemo<Filter[]>(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section id="projects" kicker="Projects" title="Selected work">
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
          <article key={p.title} className="card card-hover project fade-in" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="project-top">
              <span className="category">{p.category}</span>
              {p.status && <span className="status">{p.status}</span>}
            </div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            {p.highlight && <p className="highlight">{p.highlight}</p>}
            <div className="tags">
              {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            {p.link && (
              <a className="project-link" href={p.link} target="_blank" rel="noreferrer">
                View project <FiArrowUpRight />
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
