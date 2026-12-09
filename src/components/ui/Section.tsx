import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { sections } from "../../data/sections";
// Wrapper used by every section. Title and number come from src/data/sections.ts.
export default function Section({ id, children }: { id: string; children: ReactNode }) {
  const enabled = sections.filter((s) => s.enabled);
  const index = enabled.findIndex((s) => s.id === id);
  const meta = enabled[index];
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}>
        <p className="eyebrow">{String(index + 1).padStart(2, "0")} / {meta?.navLabel}</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{meta?.title}</h2>
        {meta?.intro && <p className="mt-4 max-w-xl text-muted">{meta.intro}</p>}
        <div className="mt-10">{children}</div>
      </motion.div>
    </section>
  );
}
