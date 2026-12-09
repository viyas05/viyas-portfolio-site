// ============================================================
// EDIT ME: projects. The layout adjusts automatically.
//  - ADD a project: copy one block, paste it in the list, change the text.
//  - REMOVE a project: delete its block.
//  - status.tone: "success" (green) | "warning" (amber) | "info" (blue)
//  - image: put the file in public/images/ and write "/images/your-file.png" (or leave "").
//  - links: any number of { label, url, icon }. Icons: github, docs, external, globe, code.
// ============================================================
import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "OR Gate RTL-to-GDSII Implementation",
    status: { label: "Completed", tone: "success" },
    description: "A complete RTL-to-GDSII flow for a simple OR gate on the SKY130B process: Verilog design, simulation, synthesis, physical implementation, GDSII generation and layout inspection in KLayout.",
    tags: ["Verilog", "Icarus Verilog", "Yosys", "OpenROAD", "SKY130B", "KLayout"],
    image: "",
    links: [
      { label: "Repository", url: "https://github.com/YOUR-GITHUB-USERNAME/or-gate-rtl-to-gdsii", icon: "github" }, // PLACEHOLDER
      { label: "Documentation", url: "https://example.com/or-gate-docs", icon: "docs" },                          // PLACEHOLDER
    ],
  },
  {
    title: "8-bit ALU RTL-to-GDSII",
    status: { label: "Planned / In Progress", tone: "warning" },
    description: "Planned: an 8-bit ALU with arithmetic and logical operations, taken through RTL simulation, synthesis, physical implementation and GDSII generation on SKY130B.",
    tags: ["Verilog", "SKY130B", "Planned"],
    image: "",
    links: [], // add links here once the repository exists
  },
];
