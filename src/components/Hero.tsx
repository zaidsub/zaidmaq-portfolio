import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowRight, FiMail } from "react-icons/fi";
import type { Project } from "../data";
import { useContent } from "../content";
import { Ribbon } from "./Ribbon";

type Props = { onOpen: (p: Project) => void };

export function Hero({ onOpen }: Props) {
  const { profile, hero } = useContent();
  const idx = hero.emphasis ? hero.line2.indexOf(hero.emphasis) : -1;
  return (
    <section id="home" className="hero">
      <p className="hero-eyebrow reveal">
        <span className="status-dot" /> {profile.name} · {profile.location}
      </p>

      <div className="hero-stack">
        <h1 className="hero-title">
          <span className="line line-1">{hero.line1}</span>
          <span className="line line-2">
            {idx >= 0 ? (
              <>
                {hero.line2.slice(0, idx)}
                <em>{hero.emphasis}</em>
                {hero.line2.slice(idx + hero.emphasis.length)}
              </>
            ) : (
              hero.line2
            )}
          </span>
        </h1>
        <Ribbon onOpen={onOpen} />
      </div>

      <p className="hero-intro reveal">{profile.intro}</p>

      <div className="hero-actions reveal">
        <a href="#projects" className="btn btn-primary">See my work <FiArrowRight /></a>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
        </div>
      </div>

      <a href="#about" className="scroll-hint">
        <span>Scroll to explore</span>
        <span className="mouse"><span /></span>
      </a>
    </section>
  );
}
