import { FiAward } from "react-icons/fi";
import { useContent } from "../content";
import { Section } from "./Section";

export function Education() {
  const { certifications, education } = useContent();
  return (
    <Section id="education" kicker="Education" title={<>Learning & <em>credentials</em></>}>
      <div className="edu-grid">
        {education.map((e, i) => (
          <div key={e.school} className="card edu reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <span className="exp-period">{e.period}</span>
            <h3>{e.degree}</h3>
            <p className="exp-company">{e.school}</p>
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
