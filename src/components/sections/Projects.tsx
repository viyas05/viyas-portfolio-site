import Section from "../ui/Section";
import ProjectCard from "../ProjectCard";
import { projects } from "../../data/projects";
export default function Projects() {
  return <Section id="projects"><div className="grid gap-6 lg:grid-cols-2">{projects.map((p) => <ProjectCard key={p.title} project={p} />)}</div></Section>;
}
