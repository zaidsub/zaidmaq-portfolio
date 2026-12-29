import { useState } from "react";
import { useScroll } from "../hooks/useScroll";
import { useContent } from "../content";

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "ventures", label: "Ventures" },
  { id: "education", label: "Education" },
];
const ids = ["home", ...links.map((l) => l.id), "contact"];

export function Nav() {
  const { profile } = useContent();
  const { progress, active } = useScroll(ids);
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav ${progress > 0.01 ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark" />{profile.shortName.toLowerCase()}<span className="logo-dot">.</span>
        </a>
        <nav className={`nav-pill ${open ? "open" : ""}`}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? "active" : ""} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-primary btn-sm nav-cta">Get in touch</a>
        <button className={`burger ${open ? "open" : ""}`} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
