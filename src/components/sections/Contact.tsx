import Section from "../ui/Section";
import { icons } from "../ui/icons";
import { contactItems } from "../../data/links";
export default function Contact() {
  return (
    <Section id="contact">
      <div className="grid gap-4 sm:grid-cols-2">
        {contactItems.map(({ icon, label, href, text, download }) => { const Icon = icons[icon]; return (
          <a key={label} href={href} {...(download ? { download: true } : { target: "_blank", rel: "noreferrer" })} className="card flex items-center gap-4 p-5">
            <Icon className="text-accent" size={20} /><span><span className="block text-xs uppercase tracking-wider text-muted">{label}</span><span className="text-sm">{text}</span></span>
          </a>
        ); })}
      </div>
    </Section>
  );
}
