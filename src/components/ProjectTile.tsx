import { FiCamera, FiCpu, FiDroplet, FiGlobe, FiNavigation, FiSearch, FiShare2, FiZap } from "react-icons/fi";
import type { IconType } from "react-icons";
import type { Project } from "../data";

const icons: Record<string, IconType> = {
  cpu: FiCpu,
  globe: FiGlobe,
  zap: FiZap,
  droplet: FiDroplet,
  camera: FiCamera,
  navigation: FiNavigation,
  search: FiSearch,
  share: FiShare2,
};

/** Visual for a project: the screenshot if one is set, otherwise a designed tile. */
export function ProjectTile({ project, compact = false }: { project: Project; compact?: boolean }) {
  if (project.image) {
    return <img className="tile tile-image" src={project.image} alt={project.title} loading="lazy" />;
  }
  const Icon = icons[project.tile.icon] ?? FiCpu;
  return (
    <div className="tile" style={{ background: project.tile.bg, color: project.tile.fg }}>
      <span className="tile-cat">{project.category}</span>
      <Icon className="tile-icon" />
      <span className="tile-name">{compact ? project.short : project.title}</span>
    </div>
  );
}
