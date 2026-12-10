import { Background } from "./components/Background";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Ventures } from "./components/Ventures";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();
  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Ventures />
        <Education />
        <Contact />
      </main>
    </>
  );
}
