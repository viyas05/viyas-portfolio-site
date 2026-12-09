import Section from "../ui/Section";
import { journey } from "../../data/journey";
export default function Journey() {
  return (
    <Section id="journey">
      <ol className="relative ml-3 space-y-8 border-l border-line">
        {journey.map((j) => (
          <li key={j.title} className="pl-8">
            <span className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
            <h3 className="font-medium">{j.title} <span className="ml-2 font-mono text-xs text-accent">{j.status}</span></h3>
            <p className="mt-1 text-sm text-muted">{j.note}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
