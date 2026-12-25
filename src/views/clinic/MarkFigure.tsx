import { clinicPage } from "@/content/clinic";
import { LogoMark } from "@/components/Logo";

// FIG. 1: the clinic's mark on the plate grid, with leader-line callouts.
// Callout anchors: points on the traced mark (viewBox 83 121 795 937), scaled 0.503 into a 400 x 490 box.
// Desktop: overlay 1000 × 620, logo box at 300/65 (native x+250, y+25), labels in the plate.
// Phones: overlay -30 0 560 550, logo at its own coordinates, numbers only, legend list below.

const mono = { fontFamily: "var(--font-mono)" } as const;

type Line = { d: string; dot: [number, number]; pulp?: boolean };

const desktop: (Line & { tx: number; ty: number; anchor: "start" | "end" })[] = [
  { dot: [510, 97], d: "M510 97 L560 40 H980", tx: 980, ty: 40, anchor: "end", pulp: true },
  { dot: [317, 250], d: "M317 250 H20", tx: 20, ty: 255, anchor: "start" },
  { dot: [548, 416], d: "M548 416 L640 500 H980", tx: 980, ty: 500, anchor: "end" },
];

const phone: (Line & { box: [number, number] })[] = [
  { dot: [260, 72], d: "M260 72 L400 30", box: [400, 30], pulp: true },
  { dot: [67, 226], d: "M67 226 H8", box: [-10, 230] },
  { dot: [298, 391], d: "M298 391 L470 470", box: [470, 470] },
];

export function MarkFigure() {
  const m = clinicPage.mark;
  return (
    <figure className="relative" aria-label={m.label} role="group">
      <figcaption className="legend flex flex-wrap justify-between gap-x-4 gap-y-1 text-muted">
        <span>{m.figCaption}</span>
        <span>{m.figNote}</span>
      </figcaption>

      {/* Desktop plate: labels drawn in the figure */}
      <div aria-hidden className="relative mt-4 hidden aspect-[1000/620] md:block">
        <LogoMark className="absolute top-[10.484%] left-[30%] h-[79.032%] w-[40%] text-pulp" />
        <svg viewBox="0 0 1000 620" className="absolute inset-0 h-full w-full" fill="none">
          {desktop.map((c, i) => {
            const col = c.pulp ? "var(--color-pulp)" : "var(--color-ink)";
            return (
              <g key={i}>
                <path className="fig-draw fig-lead" style={{ ["--d" as string]: `${240 + i * 120}ms` }} pathLength={1} d={c.d} stroke={col} strokeWidth="1.5" />
                <circle cx={c.dot[0]} cy={c.dot[1]} r="5" fill={col} />
                <text x={c.tx} y={c.ty - 12} textAnchor={c.anchor} fill={col} fontSize="20" letterSpacing="0.8" style={mono}>
                  {`${m.callouts[i].n} · ${m.callouts[i].title}`.toUpperCase()}
                </text>
                <text x={c.tx} y={c.ty + 28} textAnchor={c.anchor} fill="var(--color-muted)" fontSize="19" letterSpacing="0.4" style={mono}>
                  {m.callouts[i].note}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Phone plate: the mark large, numbered markers */}
      <div aria-hidden className="relative mx-auto mt-4 aspect-[560/550] w-full max-w-[420px] md:hidden">
        <LogoMark className="absolute top-[7.273%] left-[14.286%] h-[89.091%] w-[71.429%] text-pulp" />
        <svg viewBox="-30 0 560 550" className="absolute inset-0 h-full w-full" fill="none">
          {phone.map((c, i) => {
            const col = c.pulp ? "var(--color-pulp)" : "var(--color-ink)";
            return (
              <g key={i}>
                <path className="fig-draw fig-lead" style={{ ["--d" as string]: `${240 + i * 120}ms` }} pathLength={1} d={c.d} stroke={col} strokeWidth="2.5" />
                <circle cx={c.dot[0]} cy={c.dot[1]} r="7" fill={col} />
                <rect x={c.box[0] - 18} y={c.box[1] - 18} width="36" height="36" fill="var(--color-enamel)" stroke={col} strokeWidth="2.5" />
                <text x={c.box[0]} y={c.box[1] + 8} textAnchor="middle" fill={col} fontSize="24" style={mono}>
                  {m.callouts[i].n}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* The legend: read on phones, kept for screen readers on desktop */}
      <ol className="mt-4 grid gap-3 md:sr-only">
        {m.callouts.map((c, i) => (
          <li key={c.n} className="grid grid-cols-[2rem_1fr] gap-3 border-t border-rule pt-3">
            <span className={`legend flex h-6 w-6 items-center justify-center border-[1.5px] ${i === 0 ? "border-pulp text-pulp" : "border-ink text-ink"}`}>{c.n}</span>
            <p>
              <span className="legend block text-ink">{c.title}</span>
              <span className="text-muted">{c.body}</span>
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
