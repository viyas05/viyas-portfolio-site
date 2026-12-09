// ============================================================
// EDIT ME: social links and contact details.
// Replace every PLACEHOLDER value with your real one. Used by the hero, GitHub and Contact sections.
// ============================================================
import type { IconName } from "../components/ui/icons";

export const links = {
  github: "https://github.com/YOUR-GITHUB-USERNAME",        // PLACEHOLDER
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN-ID",  // PLACEHOLDER
  email: "your.email@example.com",                           // PLACEHOLDER
  resume: "/resume.pdf",                                     // put your PDF at public/resume.pdf
};

// Cards shown in the Contact section. Add, remove or reorder entries.
export const contactItems: { label: string; text: string; href: string; icon: IconName; download?: boolean }[] = [
  { label: "Email", text: links.email, href: `mailto:${links.email}`, icon: "mail" },
  { label: "LinkedIn", text: "Connect on LinkedIn", href: links.linkedin, icon: "linkedin" },
  { label: "GitHub", text: "View repositories", href: links.github, icon: "github" },
  { label: "Resume", text: "Download resume", href: links.resume, icon: "download", download: true },
];
