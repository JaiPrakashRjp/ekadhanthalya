"use client";

import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";

// FIG. 1: a molar in cross-section, drawn for this site (no stock art).
// `progress` 0 → 1 walks the treatment: 1 enamel · 2 pulp (pain) · 3 canals sealed · 4 new crown.
// Without `progress` the figure shows the finished state (canals sealed, crown on).

export type Callout = { title: string; note: string };

export const defaultCallouts: [Callout, Callout, Callout, Callout] = [
  { title: "1 · Enamel", note: "Hard outer shell" },
  { title: "2 · Pulp", note: "Where pain starts" },
  { title: "3 · Canals sealed", note: "By Dr. Aditya" },
  { title: "4 · New crown", note: "By Dr. Kavitha" },
];

const P = {
  gum: "M30 216 C62 214 72 186 96 188 C120 190 130 200 150 200 C170 200 180 190 204 188 C228 186 238 214 270 216 C262 300 240 380 150 420 C60 380 38 300 30 216 Z",
  tooth:
    "M64 92 C60 52 92 30 120 40 C134 45 142 50 150 50 C158 50 166 45 180 40 C208 30 240 52 236 92 C234 128 226 156 220 178 C214 222 206 280 194 350 C190 376 172 380 168 356 L158 262 C156 250 144 250 142 262 L132 356 C128 380 110 376 106 350 C94 280 86 222 80 178 C74 156 66 128 64 92 Z",
  enamel:
    "M64 92 C60 52 92 30 120 40 C134 45 142 50 150 50 C158 50 166 45 180 40 C208 30 240 52 236 92 C234 128 228 154 222 172 C190 184 110 184 78 172 C72 154 66 128 64 92 Z",
  dentinCore:
    "M82 100 C82 74 104 62 124 68 C136 72 144 74 150 74 C158 74 164 72 176 68 C196 62 218 74 218 100 C217 130 212 152 208 172 L92 172 C88 152 83 130 82 100 Z",
  pulp:
    "M108 118 C106 104 116 98 122 108 C128 116 140 118 150 118 C160 118 172 116 178 108 C184 98 194 104 192 118 C191 140 184 156 178 166 C180 230 176 300 172 350 L166 350 C164 300 160 230 156 182 L144 182 C140 230 136 300 134 350 L128 350 C124 300 120 230 122 166 C116 156 109 140 108 118 Z",
  canalL: "M126 168 C123 240 128 300 131 346",
  canalR: "M174 168 C177 240 172 300 169 346",
  chamber: "M114 120 C120 128 136 132 150 132 C164 132 180 128 186 120",
  crown:
    "M60 92 C56 48 90 24 120 35 C134 40 142 45 150 45 C158 45 166 40 180 35 C210 24 244 48 240 92 C238 130 230 156 224 176 C190 189 110 189 76 176 C70 156 62 130 60 92 Z",
  crownMargin: "M78 172 C110 182 190 182 222 172",
};

const seg = (a: number, b: number) => [a, b];

type Props = {
  progress?: MotionValue<number>;
  callouts?: [Callout, Callout, Callout, Callout];
  /** CSS draw-in of outlines on first paint (hero). Pure CSS, runs only when JS is on. */
  drawIn?: boolean;
  className?: string;
  title?: string;
  /** show the numbered legend under the figure on phones */
  legend?: boolean;
  /** override the SVG viewBox (e.g. crop to the tooth on phones) */
  viewBox?: string;
  svgClassName?: string;
};

export function ToothFigure({ progress, callouts = defaultCallouts, drawIn = false, className = "", title, legend = true, viewBox = "0 0 600 440", svgClassName }: Props) {
  const finished = useMotionValue(1);
  const p = progress ?? finished;

  // stage windows
  const s1 = useTransform(p, seg(0, 0.18), [0, 1], { clamp: true });
  const s2 = useTransform(p, seg(0.18, 0.42), [0, 1], { clamp: true });
  const s3 = useTransform(p, seg(0.42, 0.7), [0, 1], { clamp: true });
  const s4 = useTransform(p, seg(0.7, 1), [0, 1], { clamp: true });

  // pulp: pale → maroon (pain) → pale again once cleaned
  const pulpFill = useTransform(p, [0, 0.18, 0.36, 0.48, 0.62], ["#e7cfc6", "#e7cfc6", "#5e1b1e", "#5e1b1e", "#f3e6e0"]);
  const sealLen = useTransform(s3, [0, 1], [0, 1]);
  const chamberOpacity = useTransform(s3, [0.7, 1], [0, 1]);
  const enamelOpacity = useTransform(s4, [0, 0.5], [1, 0]);
  const crownY = useTransform(s4, [0, 1], [-140, 0]);
  const crownOpacity = useTransform(s4, [0, 0.25, 1], [0, 1, 1]);

  // callout emphasis: future 0.22, active 1, done 0.6 (finished state: all 1)
  const c1 = useTransform(p, [0, 0.05, 0.18, 0.24, 1], [1, 1, 1, 0.6, 1]);
  const c2 = useTransform(p, [0, 0.16, 0.2, 0.42, 0.5, 0.99, 1], [0.22, 0.22, 1, 1, 0.6, 0.6, 1]);
  const c3 = useTransform(p, [0, 0.4, 0.44, 0.7, 0.76, 0.99, 1], [0.22, 0.22, 1, 1, 0.6, 0.6, 1]);
  const c4 = useTransform(p, [0, 0.68, 0.72, 1], [0.22, 0.22, 1, 1]);
  void s1;
  void s2;

  const draw = drawIn ? "fig-draw" : "";

  return (
    <figure className={`relative ${className}`}>
      <div className="h-full overflow-hidden">
        <svg
          viewBox={viewBox}
          role="img"
          aria-label={title ?? "Cross-section of a molar: enamel, pulp, two root canals sealed, and a new crown"}
          className={svgClassName ?? "mx-auto -ml-[25%] block h-auto w-[150%] max-w-none md:ml-0 md:w-full"}
        >
          <defs>
            <linearGradient id="gumFade" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--color-gum)" stopOpacity="0.95" />
              <stop offset="1" stopColor="var(--color-gum)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g transform="translate(150 6)">
            <path d={P.gum} fill="url(#gumFade)" />
            <path className={draw} style={{ ["--d" as string]: "0ms" }} pathLength={1} d={P.tooth} fill="var(--color-dentin)" stroke="var(--color-ink)" strokeWidth="2" />
            <motion.path style={{ opacity: enamelOpacity }} d={P.enamel} fill="#fbfaf6" stroke="var(--color-ink)" strokeWidth="2" />
            <motion.path style={{ opacity: enamelOpacity }} d={P.dentinCore} fill="var(--color-dentin)" stroke="var(--color-ink)" strokeWidth="1" strokeDasharray="3 4" />
            <motion.path style={{ fill: pulpFill }} className={draw} pathLength={1} d={P.pulp} stroke="var(--color-ink)" strokeWidth="1.4" />
            <motion.path d={P.canalL} stroke="var(--color-sealed)" strokeWidth="5" strokeLinecap="round" fill="none" style={{ pathLength: sealLen }} />
            <motion.path d={P.canalR} stroke="var(--color-sealed)" strokeWidth="5" strokeLinecap="round" fill="none" style={{ pathLength: sealLen }} />
            <motion.path d={P.chamber} stroke="var(--color-sealed)" strokeWidth="9" strokeLinecap="round" fill="none" style={{ opacity: chamberOpacity }} />
            <motion.g style={{ y: crownY, opacity: crownOpacity }}>
              <path className={draw} style={{ ["--d" as string]: "160ms" }} pathLength={1} d={P.crown} fill="#f7f6f1" stroke="var(--color-ink)" strokeWidth="2" />
              <path d={P.crownMargin} stroke="var(--color-ink)" strokeWidth="1" fill="none" />
            </motion.g>
          </g>

          {/* Callouts: desktop labels in the plate; phones get the legend list below */}
          <g className="hidden md:inline" fontFamily="var(--font-mono)" fontSize="11.5" letterSpacing="0.4">
            <motion.g style={{ opacity: c1 }}>
              <circle cx="219" cy="110" r="3" fill="var(--color-ink)" />
              <path className={`${draw} fig-lead`} style={{ ["--d" as string]: "380ms" }} pathLength={1} d="M219 110 H16" stroke="var(--color-ink)" fill="none" />
              <text x="16" y="101" fill="var(--color-ink)">{callouts[0].title.toUpperCase()}</text>
              <text x="16" y="128" fill="var(--color-muted)">{callouts[0].note}</text>
            </motion.g>
            <motion.g style={{ opacity: c2 }}>
              <circle cx="300" cy="146" r="3" fill="var(--color-pulp)" />
              <path className={`${draw} fig-lead`} style={{ ["--d" as string]: "460ms" }} pathLength={1} d="M300 146 L246 236 H16" stroke="var(--color-pulp)" fill="none" />
              <text x="16" y="227" fill="var(--color-pulp)">{callouts[1].title.toUpperCase()}</text>
              <text x="16" y="254" fill="var(--color-muted)">{callouts[1].note}</text>
            </motion.g>
            <motion.g style={{ opacity: c3 }}>
              <circle cx="322" cy="296" r="3" fill="var(--color-sealed-deep)" />
              <path className={`${draw} fig-lead`} style={{ ["--d" as string]: "540ms" }} pathLength={1} d="M322 296 H584" stroke="var(--color-sealed-deep)" fill="none" />
              <text x="584" y="287" textAnchor="end" fill="var(--color-ink)">{callouts[2].title.toUpperCase()}</text>
              <text x="584" y="314" textAnchor="end" fill="var(--color-muted)">{callouts[2].note}</text>
            </motion.g>
            <motion.g style={{ opacity: c4 }}>
              <circle cx="378" cy="62" r="3" fill="var(--color-ink)" />
              <path className={`${draw} fig-lead`} style={{ ["--d" as string]: "620ms" }} pathLength={1} d="M378 62 H584" stroke="var(--color-ink)" fill="none" />
              <text x="584" y="53" textAnchor="end" fill="var(--color-ink)">{callouts[3].title.toUpperCase()}</text>
              <text x="584" y="80" textAnchor="end" fill="var(--color-muted)">{callouts[3].note}</text>
            </motion.g>
          </g>
        </svg>
      </div>

      {legend && <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 md:hidden">
        {callouts.map((c, i) => (
          <motion.li key={c.title} style={{ opacity: [c1, c2, c3, c4][i] }} className="border-t border-rule pt-2">
            <span className={`legend block ${i === 1 ? "text-pulp" : "text-ink"}`}>{c.title}</span>
            <span className="text-sm text-muted">{c.note}</span>
          </motion.li>
        ))}
      </ol>}
    </figure>
  );
}
