import { ventures } from "../data";
import { Section } from "./Section";

export function Ventures() {
  return (
    <Section id="ventures" kicker="Ventures" title="Side work & ideas">
      <div className="venture-grid">
        {ventures.map((v, i) => (
          <div key={v.title} className="card card-hover venture reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <span className="status neutral">{v.tag}</span>
            <h3>{v.title}</h3>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
