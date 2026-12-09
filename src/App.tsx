import type { ComponentType } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Journey from "./components/sections/Journey";
import GitHub from "./components/sections/GitHub";
import Contact from "./components/sections/Contact";
import { sections } from "./data/sections";

// Maps a section id (from src/data/sections.ts) to its component.
const registry: Record<string, ComponentType> = { about: About, skills: Skills, projects: Projects, journey: Journey, github: GitHub, contact: Contact };

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        {sections.filter((s) => s.enabled && registry[s.id]).map((s) => { const C = registry[s.id]; return <C key={s.id} />; })}
      </main>
      <Footer />
    </>
  );
}
