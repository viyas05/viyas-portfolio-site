import { useState } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { profile } from "../data/profile";
import { sections } from "../data/sections";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const items = sections.filter((s) => s.enabled);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm font-medium"><Cpu size={18} className="text-accent" />{profile.handle}</a>
        <ul className="hidden gap-7 md:flex">
          {items.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-sm text-muted transition-colors hover:text-white">{s.navLabel}</a></li>)}
        </ul>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <ul className="border-t border-line bg-ink px-5 py-3 md:hidden">
          {items.map((s) => <li key={s.id}><a href={`#${s.id}`} onClick={() => setOpen(false)} className="block py-2.5 text-muted hover:text-white">{s.navLabel}</a></li>)}
        </ul>
      )}
    </header>
  );
}
