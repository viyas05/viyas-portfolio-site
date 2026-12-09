import { ExternalLink } from "lucide-react";
import Section from "../ui/Section";
import Button from "../ui/Button";
import { links } from "../../data/links";
import { repos, reposEmptyMessage, githubButtonLabel } from "../../data/repos";
export default function GitHub() {
  return (
    <Section id="github">
      <Button label={githubButtonLabel} href={links.github} icon="github" />
      {repos.length > 0 ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {repos.map((r) => (
            <li key={r.name}><a href={r.url} target="_blank" rel="noreferrer" className="card block p-5">
              <span className="flex items-center justify-between font-mono text-sm text-accent">{r.name}<ExternalLink size={14} /></span>
              <span className="mt-2 block text-sm text-muted">{r.description}</span></a></li>
          ))}
        </ul>
      ) : <p className="mt-6 text-sm text-muted">{reposEmptyMessage}</p>}
    </Section>
  );
}
