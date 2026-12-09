import type { Tone } from "../../types";
export default function Badge({ tone, children }: { tone: Tone; children: string }) { return <span className={`badge badge-${tone}`}>{children}</span>; }
