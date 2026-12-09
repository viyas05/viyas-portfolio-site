import { motion } from "framer-motion";
import ChipArt from "./ChipArt";
import Button from "./ui/Button";
import { profile } from "../data/profile";
export default function Hero() {
  const { greeting, headline, tagline, buttons } = profile.hero;
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="circuit-bg absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="font-mono text-sm text-accent">{greeting}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{headline}</h1>
          <p className="mt-5 max-w-lg text-lg text-muted">{tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">{buttons.map((b) => <Button key={b.label} {...b} />)}</div>
        </motion.div>
        <motion.div className="flex justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}><ChipArt /></motion.div>
      </div>
    </section>
  );
}
