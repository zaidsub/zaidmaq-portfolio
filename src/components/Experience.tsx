import { experience } from "../data";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" kicker="Experience" title="Where I've worked">
      <ol className="timeline">
        {experience.map((job, i) => (
          <li key={job.company} className="timeline-item reveal" style={{ transitionDelay: `${i * 100}ms` }}>
            <span className="timeline-dot" />
            <div className="card timeline-card">
              <div className="timeline-head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="company">{job.company}</p>
                </div>
                {job.period && <span className="period">{job.period}</span>}
              </div>
              <ul>
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
