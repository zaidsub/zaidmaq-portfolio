import type { ReactNode } from "react";

type Props = { id: string; kicker: string; title: ReactNode; children: ReactNode };

export function Section({ id, kicker, title, children }: Props) {
  return (
    <section id={id} className="section">
      <div className="section-head reveal">
        <span className="kicker">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
