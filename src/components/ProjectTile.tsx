import {
  FiCamera, FiCode, FiCpu, FiDatabase, FiDroplet, FiGlobe, FiImage, FiLayers, FiNavigation, FiRadio, FiSearch, FiShare2, FiZap,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { projectImages, type Project } from "../data";

export const tileIcons: Record<string, IconType> = {
  cpu: FiCpu,
  globe: FiGlobe,
  zap: FiZap,
  droplet: FiDroplet,
  camera: FiCamera,
  navigation: FiNavigation,
  search: FiSearch,
  share: FiShare2,
  code: FiCode,
  database: FiDatabase,
  radio: FiRadio,
  layers: FiLayers,
};

/** Visual for a project: its cover image if it has one, otherwise a designed tile. */
export function ProjectTile({ project, compact = false, showCount = false }: {
  project: Project;
  compact?: boolean;
  showCount?: boolean;
}) {
  const images = projectImages(project);
  if (images.length > 0) {
    return (
      <div className="tile tile-photo">
        <img src={images[0]} alt={project.title} loading="lazy" />
        {showCount && images.length > 1 && (
          <span className="tile-count"><FiImage /> {images.length}</span>
        )}
      </div>
    );
  }
  const Icon = tileIcons[project.tile?.icon ?? "cpu"] ?? FiCpu;
  return (
    <div className="tile" style={{ background: project.tile?.bg ?? "#ffffff", color: project.tile?.fg ?? "#141414" }}>
      <span className="tile-cat">{project.category}</span>
      <Icon className="tile-icon" />
      <span className="tile-name">{compact ? project.short : project.title}</span>
    </div>
  );
}
