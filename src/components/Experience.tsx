import { useContent } from "../content";
import { Section } from "./Section";

export function Experience() {
  const { experience } = useContent();
  return (
    <Section id="experience" kicker="Experience" title={<>Where I've <em>worked</em></>}>
      <ol className="exp-list">
        {experience.map((job, i) => (
          <li key={`${job.company}-${i}`} className="exp-row reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <span className="exp-period">{job.period ?? ""}</span>
            <div className="exp-main">
              <h3>{job.role}</h3>
              <p className="exp-company">{job.company}</p>
            </div>
            <ul className="exp-points">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
