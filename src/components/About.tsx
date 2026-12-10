import { FiShield, FiCloud, FiCpu, FiBriefcase } from "react-icons/fi";
import { about, skills } from "../data";
import { Section } from "./Section";

const icons = [FiShield, FiCloud, FiCpu, FiBriefcase];

export function About() {
  return (
    <Section id="about" kicker="About" title="Security mindset, business perspective.">
      <p className="lead reveal">{about.text}</p>
      <div className="focus-grid">
        {about.focus.map((f, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={f.title} className="card card-hover focus reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <Icon className="focus-icon" />
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          );
        })}
      </div>
      <div className="skills reveal">
        {skills.map((g) => (
          <div key={g.group} className="skill-group">
            <span className="skill-label">{g.group}</span>
            <div className="skill-items">
              {g.items.map((s) => <span key={s} className="tag">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
