import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiCheck, FiCopy, FiMail } from "react-icons/fi";
import { profile } from "../data";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="contact-box reveal">
        <span className="kicker">Contact</span>
        <h2>Let's work together.</h2>
        <p>Open to roles, projects and partnerships.</p>
        <div className="contact-actions">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}><FiMail /> Send an email</a>
          <button className="btn btn-secondary" onClick={copy}>
            {copied ? <><FiCheck /> Copied!</> : <><FiCopy /> {profile.email}</>}
          </button>
        </div>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
      <footer className="footer">© {new Date().getFullYear()} {profile.name} · Built with React & TypeScript</footer>
    </section>
  );
}
