import { FiCpu, FiRadio, FiBarChart2, FiShield } from "react-icons/fi";
import { useContent } from "../content";
import { Section } from "./Section";

const icons = [FiCpu, FiRadio, FiBarChart2, FiShield];

export function About() {
  const { about, glance, skills } = useContent();
  return (
    <Section id="about" kicker="About" title={<>Security taught me how systems break. <em>Now I build them.</em></>}>
      <div className="about-grid">
        <p className="lead reveal">{about.text}</p>
        <dl className="glance reveal">
          {glance.map((g) => (
            <div key={g.label} className="glance-row">
              <dt>{g.label}</dt>
              <dd>{g.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="focus-grid">
        {about.focus.map((f, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={f.title} className={`card card-hover focus reveal ${i === 3 ? "focus-muted" : ""}`} style={{ transitionDelay: `${i * 70}ms` }}>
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
