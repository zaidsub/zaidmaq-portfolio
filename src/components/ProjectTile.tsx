import {
  FiCamera, FiCode, FiCpu, FiDatabase, FiDroplet, FiGlobe, FiLayers, FiNavigation, FiRadio, FiSearch, FiShare2, FiZap,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import type { Project } from "../data";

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

/** Visual for a project: the screenshot if one is set, otherwise a designed tile. */
export function ProjectTile({ project, compact = false }: { project: Project; compact?: boolean }) {
  if (project.image) {
    return <img className="tile tile-image" src={project.image} alt={project.title} loading="lazy" />;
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
