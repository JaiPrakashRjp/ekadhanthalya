"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { home } from "@/content/home";
import { ToothFigure } from "@/components/ToothFigure";

// Scrolling walks through the treatment: pain in the pulp, canals sealed (Dr. Aditya), a new crown (Dr. Kavitha).
// Without JS or with reduced motion: the finished figure with the four stages as a list.
const WINDOWS: [number, number][] = [[0, 0.18], [0.18, 0.42], [0.42, 0.7], [0.7, 1]];

export function StorySequence() {
  const s = home.story;
  const section = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [phone, setPhone] = useState(false);
  const p = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once after hydration
    setPhone(window.matchMedia("(max-width: 767px)").matches);
    setLive(true);
  }, []);
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (live) p.set(v); });
  useEffect(() => { if (live) p.set(scrollYProgress.get()); }, [live, p, scrollYProgress]);

  const heading = (
    <>
      <p className="legend inline-flex items-center gap-2 text-sealed-deep"><span className="h-1.5 w-1.5 rounded-full bg-pulp" />{s.eyebrow}</p>
      <h2 id="story-title" className="mt-4 text-h2 font-light">{s.title}</h2>
    </>
  );

  if (!live) {
    return (
      <section ref={section} aria-labelledby="story-title" className="relative container-plate py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            {heading}
            <p className="mt-5 max-w-[46ch] text-lead text-muted">{s.intro}</p>
            <ol className="mt-8 grid gap-3">
              {s.stages.map((st) => (
                <li key={st.n} className="rounded-[var(--radius-card-sm)] bg-card p-5">
                  <p className="text-xs tracking-[0.12em] text-pulp uppercase">Stage {st.n} · {st.title}</p>
                  <p className="mt-2 text-muted">{st.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[var(--radius-card)] bg-card p-6 md:col-span-7"><ToothFigure /></div>
        </div>
      </section>
    );
  }

  return (
    <section ref={section} aria-labelledby="story-title" className="relative h-[400vh]">
      <div className="sticky top-[72px] h-[calc(100dvh-72px-56px-env(safe-area-inset-bottom))] px-3 py-3 md:top-[84px] md:h-[calc(100dvh-84px)] md:px-5 md:py-5">
        <div className="grid h-full grid-rows-[auto_1fr_auto] gap-4 rounded-[var(--radius-card)] bg-dentin p-5 md:grid-cols-12 md:grid-rows-1 md:items-center md:gap-10 md:p-12">
          <div className="md:col-span-5">
            {heading}
            <p className="mt-4 hidden max-w-[42ch] text-lead text-muted md:block">{s.intro}</p>
            <div className="relative mt-8 hidden min-h-[200px] md:block">
              {s.stages.map((st, i) => <Stage key={st.n} p={p} i={i} st={st} />)}
            </div>
            <div className="mt-4 hidden md:block"><Dots p={p} /></div>
          </div>
          <div className="relative min-h-0 rounded-[var(--radius-card-sm)] bg-card p-3 md:col-span-7 md:h-[86%] md:p-6">
            <div className="flex h-full items-center justify-center">
              <ToothFigure
                progress={p}
                legend={false}
                className="h-full w-full"
                viewBox={phone ? "160 0 280 440" : undefined}
                svgClassName={phone ? "mx-auto block h-full w-auto" : "mx-auto block h-auto max-h-full w-full"}
              />
            </div>
          </div>
          <div className="relative min-h-[160px] md:hidden">
            {s.stages.map((st, i) => <Stage key={st.n} p={p} i={i} st={st} compact />)}
            <div className="absolute inset-x-0 bottom-0"><Dots p={p} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stage({ p, i, st, compact = false }: { p: MotionValue<number>; i: number; st: (typeof home.story.stages)[number]; compact?: boolean }) {
  const [a, b] = WINDOWS[i];
  const e = 0.015;
  const opacity = useTransform(p, i === 0 ? [0, b - e, b] : i === 3 ? [a, a + e, 1] : [a, a + e, b - e, b], i === 0 ? [1, 1, 0] : i === 3 ? [0, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(opacity, [0, 1], [12, 0]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-0 top-0">
      <p className="text-xs tracking-[0.12em] text-pulp uppercase">Stage {st.n} of 4</p>
      <h3 className={`mt-1 font-light ${compact ? "text-[1.6rem] leading-tight" : "text-h3"}`}>{st.title}</h3>
      <p className={`mt-2 max-w-[42ch] ${compact ? "text-[0.95rem]" : "text-lead"} text-muted`}>{st.body}</p>
      {st.who && <p className="mt-3 text-sm text-ink">{st.who}</p>}
    </motion.div>
  );
}

function Dots({ p }: { p: MotionValue<number> }) {
  return (
    <div aria-hidden className="flex gap-2">
      {WINDOWS.map(([a], i) => <Dot key={i} p={p} at={a} />)}
    </div>
  );
}

function Dot({ p, at }: { p: MotionValue<number>; at: number }) {
  const w = useTransform(p, [Math.max(0, at - 0.001), at], [10, 34]);
  const bg = useTransform(p, [Math.max(0, at - 0.001), at], ["#ddd0c5", "#6b1d22"]);
  return <motion.span style={{ width: w, backgroundColor: bg }} className="block h-2.5 rounded-full" />;
}
