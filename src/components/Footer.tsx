import { profile } from "../data/profile";
export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-muted">
      <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
      <p className="mt-1 font-mono text-xs">{profile.footerNote}</p>
    </footer>
  );
}
