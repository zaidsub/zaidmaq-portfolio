import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiCheck, FiCopy, FiMail } from "react-icons/fi";
import { useContent } from "../content";

export function Contact() {
  const { profile } = useContent();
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
    <section id="contact" className="contact">
      <div className="contact-inner reveal">
        <span className="kicker">Contact</span>
        <h2>Have an idea worth building? <em>Let's talk.</em></h2>
        <p>Open to roles, projects and partnerships in AI, IoT and data.</p>
        <div className="contact-actions">
          <a className="btn btn-light" href={`mailto:${profile.email}`}><FiMail /> Send an email</a>
          <button className="btn btn-outline-light" onClick={copy}>
            {copied ? <><FiCheck /> Copied!</> : <><FiCopy /> {profile.email}</>}
          </button>
        </div>
        <div className="socials socials-light">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Madrid · Built with React & TypeScript</span>
      </footer>
    </section>
  );
}
