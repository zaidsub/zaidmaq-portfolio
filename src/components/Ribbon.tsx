import type { CSSProperties } from "react";
import type { Project } from "../data";
import { useContent } from "../content";
import { ProjectTile } from "./ProjectTile";

type Props = { onOpen: (p: Project) => void };

/** A slowly rotating 3D ring of project tiles. Click a tile to open the project. */
export function Ribbon({ onOpen }: Props) {
  const { projects } = useContent();
  if (projects.length === 0) return null;
  // Repeat the list so the ring stays full.
  const items: Project[] = [];
  while (items.length < 14) items.push(...projects);
  items.length = 14;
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
