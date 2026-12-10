import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { profile, type Project } from "../data";
import { Ribbon } from "./Ribbon";

type Props = { onOpen: (p: Project) => void };

export function Hero({ onOpen }: Props) {
  return (
    <section id="home" className="hero">
      <p className="hero-eyebrow reveal">
        <span className="status-dot" /> {profile.name} · {profile.location}
      </p>

      <div className="hero-stack">
        <h1 className="hero-title">
          <span className="line line-1">From securing systems</span>
          <span className="line line-2">to <em>building</em> smart ones.</span>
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
