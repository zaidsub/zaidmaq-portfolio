import { useEffect } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { projectImages, type Project } from "../data";
import { Gallery } from "./Gallery";
import { ProjectTile } from "./ProjectTile";

type Props = { project: Project | null; onClose: () => void };

export function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;
  const images = projectImages(project);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><FiX /></button>
        {images.length > 0 ? (
          <Gallery key={project.title} images={images} title={project.title} />
        ) : (
          <div className="modal-visual"><ProjectTile project={project} /></div>
        )}
        <div className="modal-body">
          {project.context && <p className="modal-context">{project.context}</p>}
          <h3>{project.title}</h3>
          <p className="modal-desc">{project.desc}</p>
          {project.highlight && <p className="highlight">{project.highlight}</p>}
          {project.role && (
            <>
              <p className="modal-label">What I did</p>
              <ul>{project.role.map((r) => <li key={r}>{r}</li>)}</ul>
            </>
          )}
          <div className="tags">{project.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          {project.link && (
            <a className="btn btn-primary" href={project.link} target="_blank" rel="noreferrer">
              View project <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
