import Section from "../ui/Section";
import { skills } from "../../data/skills";
export default function Skills() {
  return (
    <Section id="skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g) => (
          <div key={g.category} className="card p-5">
            <h3 className="eyebrow !text-xs">{g.category}</h3>
            <ul className="mt-3 space-y-2">
              {g.items.map((i) => (
                <li key={i.name} className="flex items-center justify-between text-sm">
                  <span>{i.name}</span>{i.learning && <span className="badge badge-info !px-2 !py-0.5 !text-[10px]">learning</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
