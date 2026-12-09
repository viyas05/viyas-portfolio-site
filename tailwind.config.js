// Colours are defined ONCE in src/index.css (:root). Tailwind just reads them here.
const c = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: c("ink"), panel: c("panel"), line: c("line"), accent: c("accent"), volt: c("volt"), muted: c("muted"), success: c("success"), warning: c("warning") },
    fontFamily: { sans: ["Inter", "system-ui", "sans-serif"], mono: ["JetBrains Mono", "ui-monospace", "monospace"] },
  } },
  plugins: [],
};
