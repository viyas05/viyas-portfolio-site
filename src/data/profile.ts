// ============================================================
// EDIT ME: your personal text. Everything here appears on the site.
// ============================================================
import { links } from "./links";
import type { IconName } from "../components/ui/icons";

export const profile = {
  name: "Viyas S",
  handle: "viyas.s",                       // shown in the top-left of the navbar
  location: "Coimbatore, Tamil Nadu, India",
  footerNote: "Built with React, Vite and Tailwind CSS",

  hero: {
    greeting: "Hi, I'm Viyas.",
    headline: "Aspiring VLSI Design Verification Engineer",
    tagline: "Building and exploring digital hardware systems, RTL design, verification and ASIC physical design.",
    // Hero buttons. `href` can be a section ("#projects") or a link. Variants: "primary" | "outline".
    buttons: [
      { label: "View Projects", href: "#projects", icon: "arrow" as IconName, variant: "primary" as const },
      { label: "GitHub", href: links.github, icon: "github" as IconName, variant: "outline" as const, external: true },
      { label: "Contact Me", href: "#contact", icon: "mail" as IconName, variant: "outline" as const },
    ],
  },

  // One string = one paragraph. Add or remove lines freely.
  about: [
    "I'm an engineering undergraduate based in Coimbatore, working towards a career in VLSI design verification. I'm drawn to digital electronics and the way small logic blocks combine into real silicon.",
    "I'm learning Verilog HDL and RTL design, and building a foundation in functional verification. I'm also exploring the ASIC flow from synthesis to physical implementation, using open-source EDA tools such as Yosys, OpenROAD, KLayout and the SKY130B PDK.",
    "I'm still early in my journey, so my projects are learning-focused and documented as I go.",
  ],
};
