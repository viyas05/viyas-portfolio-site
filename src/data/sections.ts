// ============================================================
// EDIT ME: which sections appear, in what order, and their titles.
//  - Reorder lines to reorder the page and navbar.
//  - Set enabled: false to hide a section (it also disappears from the navbar).
//  - `id` must match a section component (about, skills, projects, journey, github, contact).
// ============================================================
export const sections = [
  { id: "about", navLabel: "About", title: "About Me", enabled: true },
  { id: "skills", navLabel: "Skills", title: "Technical Skills", enabled: true },
  { id: "projects", navLabel: "Projects", title: "Featured Projects", enabled: true },
  { id: "journey", navLabel: "Journey", title: "Learning Journey", enabled: true },
  { id: "github", navLabel: "GitHub", title: "GitHub", enabled: true },
  { id: "contact", navLabel: "Contact", title: "Get in Touch", enabled: true,
    intro: "Open to internships and conversations about VLSI design and verification." },
] as { id: string; navLabel: string; title: string; enabled: boolean; intro?: string }[];
