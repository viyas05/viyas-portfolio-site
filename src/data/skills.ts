// ============================================================
// EDIT ME: skills. Add a category, or add/remove items inside one.
// Add `learning: true` to show a small "learning" tag.
// ============================================================
export const skills: { category: string; items: { name: string; learning?: boolean }[] }[] = [
  { category: "HDL", items: [{ name: "Verilog" }, { name: "SystemVerilog", learning: true }] },
  { category: "Simulation", items: [{ name: "Icarus Verilog" }, { name: "Verilator" }, { name: "GTKWave" }] },
  { category: "Synthesis", items: [{ name: "Yosys" }] },
  { category: "Physical Design", items: [{ name: "OpenROAD" }, { name: "OpenLane" }] },
  { category: "Layout", items: [{ name: "KLayout" }, { name: "Magic" }] },
  { category: "Circuit Design", items: [{ name: "Xschem" }, { name: "ngspice" }] },
  { category: "Technology", items: [{ name: "SKY130B PDK" }] },
  { category: "Programming", items: [{ name: "Python", learning: true }] },
];
