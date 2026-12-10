import { useState } from "react";
import { useScroll } from "../hooks/useScroll";
import { profile } from "../data";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "ventures", label: "Ventures" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
const ids = ["home", ...links.map((l) => l.id)];

export function Nav() {
  const { progress, active } = useScroll(ids);
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav ${progress > 0.01 ? "scrolled" : ""}`}>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="nav-inner">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? "active" : ""} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <button className={`burger ${open ? "open" : ""}`} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
