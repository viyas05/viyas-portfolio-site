import type { IconName } from "./components/ui/icons";

export type Tone = "success" | "warning" | "info";
export type LinkItem = { label: string; url: string; icon: IconName };
export type Project = {
  title: string;
  status: { label: string; tone: Tone };
  description: string;
  tags: string[];
  image?: string;      // e.g. "/images/or-gate.png" (file lives in /public/images). Leave empty for a placeholder.
  links: LinkItem[];   // any number of links; use [] for none
};
