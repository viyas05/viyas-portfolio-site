// Decorative chip illustration. Colours come from the theme (see src/index.css), so it follows palette changes.
export default function ChipArt() {
  const pins = Array.from({ length: 9 }, (_, i) => 110 + i * 22);
  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-md" role="img" aria-label="Stylised semiconductor chip illustration">
      <g className="stroke-accent/35" strokeWidth="1.5" fill="none">
        {pins.map((p) => (
          <g key={p}>
            <path d={`M${p} 20 V70 H${p < 200 ? 120 : 280}`} /><path d={`M${p} 380 V330 H${p < 200 ? 120 : 280}`} />
            <path d={`M20 ${p} H70 V${p < 200 ? 120 : 280}`} /><path d={`M380 ${p} H330 V${p < 200 ? 120 : 280}`} />
          </g>
        ))}
      </g>
      <rect x="95" y="95" width="210" height="210" rx="14" className="fill-panel stroke-volt" strokeWidth="2" />
      <rect x="125" y="125" width="150" height="150" rx="8" className="fill-none stroke-accent/60" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={140 + c * 44} y={140 + r * 44} width="32" height="32" rx="4" className="fill-accent" fillOpacity={(r + c) % 2 ? 0.08 : 0.2}>
          {(r + c) % 2 === 0 && <animate attributeName="fill-opacity" values=".2;.35;.2" dur="4s" repeatCount="indefinite" />}
        </rect>
      )))}
    </svg>
  );
}
