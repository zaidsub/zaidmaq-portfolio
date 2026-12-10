import type { CSSProperties } from "react";
import { projects, type Project } from "../data";
import { ProjectTile } from "./ProjectTile";

type Props = { onOpen: (p: Project) => void };

/** A slowly rotating 3D ring of project tiles. Click a tile to open the project. */
export function Ribbon({ onOpen }: Props) {
  // Repeat the list so the ring stays full.
  const items = [...projects, ...projects].slice(0, 14);
  const n = items.length;

  return (
    <div className="ribbon-stage" aria-label="Featured projects">
      <div className="ribbon" style={{ "--n": n } as CSSProperties}>
        {items.map((p, i) => (
          <button
            key={i}
            className="ribbon-card"
            style={{ "--i": i } as CSSProperties}
            onClick={() => onOpen(p)}
            aria-label={`Open ${p.title}`}
            tabIndex={i < projects.length ? 0 : -1}
          >
            <ProjectTile project={p} compact />
          </button>
        ))}
      </div>
    </div>
  );
}
