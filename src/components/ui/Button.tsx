import { icons, type IconName } from "./icons";
type Props = { label: string; href: string; icon?: IconName; variant?: "primary" | "outline"; external?: boolean };
// Styles for .btn, .btn-primary and .btn-outline live in src/index.css
export default function Button({ label, href, icon, variant = "outline", external }: Props) {
  const Icon = icon && icons[icon];
  const ext = external || /^https?:/.test(href);
  return (
    <a href={href} className={`btn btn-${variant}`} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>
      {Icon && <Icon size={16} />}{label}
    </a>
  );
}
