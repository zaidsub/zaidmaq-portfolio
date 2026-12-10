import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail, FiMapPin, FiArrowRight } from "react-icons/fi";
import { glance, profile } from "../data";
import { useTypewriter } from "../hooks/useTypewriter";

export function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="eyebrow reveal">
          <span className="status-dot" /> Open to opportunities · <FiMapPin /> {profile.location}
        </p>
        <h1 className="reveal">{profile.name}</h1>
        <p className="role reveal">
          {role}
          <span className="caret" />
        </p>
        <p className="tagline reveal">{profile.tagline}</p>
        <div className="cta reveal">
          <a href="#projects" className="btn btn-primary">
            View my work <FiArrowRight />
          </a>
          <a href="#contact" className="btn btn-secondary">Contact me</a>
        </div>
        <div className="socials reveal">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
        </div>
      </div>

      <aside className="glance card reveal">
        <p className="glance-title">At a glance</p>
        <dl>
          {glance.map((g) => (
            <div key={g.label} className="glance-row">
              <dt>{g.label}</dt>
              <dd>{g.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
