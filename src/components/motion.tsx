"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** A photo that drifts slower than the page as it scrolls by, inside a clipped frame. */
export function ParallaxImage({
  src, alt, sizes = "100vw", className = "", imgClassName = "", strength = 12, eager = false,
}: { src: string; alt: string; sizes?: string; className?: string; imgClassName?: string; strength?: number; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-[-14%_0]">
        <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className={`object-cover ${imgClassName}`} />
      </motion.div>
    </div>
  );
}

/** Lines that rise out of a mask, one after another, once they enter the view. */
export function RiseLines({
  lines, className = "", lineClassName = "", delay = 0, immediate = false,
}: { lines: React.ReactNode[]; className?: string; lineClassName?: string; delay?: number; immediate?: boolean }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={{ y: "105%" }}
            {...(immediate ? { animate: { y: "0%" } } : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
            transition={{ duration: 1.2, ease, delay: delay + i * 0.1 }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** A paragraph whose words brighten as it scrolls through the viewport. */
export function ScrubWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, p, range }: { children: string; p: ReturnType<typeof useScroll>["scrollYProgress"]; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.18, 1]);
  return (
    <motion.span aria-hidden style={{ opacity }}>
      {children}{" "}
    </motion.span>
  );
}
