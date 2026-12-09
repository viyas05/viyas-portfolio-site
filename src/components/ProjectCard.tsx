import { Cpu } from "lucide-react";
import Badge from "./ui/Badge";
import Tag from "./ui/Tag";
import { icons } from "./ui/icons";
import type { Project } from "../types";
// One project card. Content comes from src/data/projects.ts.
export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card group flex flex-col overflow-hidden hover:-translate-y-1">
      <div className="flex h-44 items-center justify-center bg-gradient-to-br from-panel to-ink">
        {p.image ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="h-full w-full object-cover" /> : (
          <div className="flex flex-col items-center gap-2 text-muted"><Cpu size={32} className="text-accent/70" /><span className="font-mono text-xs">project image placeholder</span></div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Badge tone={p.status.tone}>{p.status.label}</Badge>
        <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
        {p.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {p.links.map((l) => { const Icon = icons[l.icon]; return (
              <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent"><Icon size={15} />{l.label}</a>
            ); })}
          </div>
        )}
      </div>
    </article>
  );
}
