import { useContent } from "../content";
import { Section } from "./Section";

export function Ventures() {
  const { ventures } = useContent();
  return (
    <Section id="ventures" kicker="Ventures" title={<>Side work & <em>ideas</em></>}>
      <div className="venture-grid">
        {ventures.map((v, i) => (
          <div key={v.title} className="card card-hover venture reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <div className="venture-top">
              <span className="venture-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="status">{v.tag}</span>
            </div>
            <h3>{v.title}</h3>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
