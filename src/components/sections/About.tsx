import Section from "../ui/Section";
import { profile } from "../../data/profile";
export default function About() {
  return <Section id="about"><div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">{profile.about.map((t) => <p key={t}>{t}</p>)}</div></Section>;
}
