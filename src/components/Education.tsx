import { FiAward, FiBookOpen } from "react-icons/fi";
import { certifications, education } from "../data";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" kicker="Education" title="Education & certifications">
      <div className="edu-grid">
        {education.map((e, i) => (
          <div key={e.school} className="card edu reveal" style={{ transitionDelay: `${i * 90}ms` }}>
            <FiBookOpen className="edu-icon" />
            <div>
              <h3>{e.degree}</h3>
              <p className="company">{e.school}</p>
              <span className="period">{e.period}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="certs reveal">
        {certifications.map((c) => (
          <span key={c} className="cert"><FiAward /> {c}</span>
        ))}
      </div>
    </Section>
  );
}
