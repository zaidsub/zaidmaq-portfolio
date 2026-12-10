import { useCallback, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Ventures } from "./components/Ventures";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { ProjectModal } from "./components/ProjectModal";
import { useReveal } from "./hooks/useReveal";
import type { Project } from "./data";

export default function App() {
  useReveal();
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <Nav />
      <main>
        <Hero onOpen={setOpen} />
        <About />
        <Projects onOpen={setOpen} />
        <Experience />
        <Ventures />
        <Education />
        <Contact />
      </main>
      <ProjectModal project={open} onClose={close} />
    </>
  );
}
