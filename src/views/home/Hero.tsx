"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { home } from "@/content/home";
import { doctors } from "@/content/site";
import { useBooking } from "@/components/booking/BookingProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const h = home.hero;
  const open = useBooking();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section ref={ref} className="px-3 pt-2 pb-3 md:px-5">
      <motion.div
        className="relative isolate flex min-h-[calc(100svh-96px)] overflow-hidden rounded-[var(--radius-card)] bg-xray md:min-h-[calc(100svh-112px)]"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease }}
      >
        <motion.div className="absolute inset-[-8%_0] -z-10" style={{ y: imgY }}>
          <motion.div className="relative h-full w-full" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}>
            <Image
              src="/photos/stock/hero-family-1.webp"
              alt="A mother and her young daughter laughing together on a sofa"
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-[68%_center] md:object-[center_35%]"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-xray/95 via-xray/70 to-transparent md:bg-gradient-to-r md:from-xray/80 md:via-xray/35 md:to-transparent" />

        <motion.div style={{ y: textY }} className="relative flex w-full flex-col justify-end p-6 pb-28 md:w-[54%] md:justify-center md:p-14 md:pb-24 lg:p-20">
          <motion.p className="legend text-sealed" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.5 }}>
            {h.eyebrow}
          </motion.p>
          <h1 className="mt-5 text-[clamp(3rem,1.6rem+5vw,6.4rem)] leading-[0.98] font-light tracking-[-0.035em] text-enamel">
            {[h.titleA, h.titleB].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <motion.span className={`block ${i === 1 ? "italic text-sealed" : ""}`} initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.3, ease, delay: 0.55 + i * 0.12 }}>
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mt-6 max-w-[40ch] text-lead text-enamel/85" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.9 }}>
            {h.lead}
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap gap-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1.05 }}>
            <button type="button" onClick={() => open({ source: "home hero" })} className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-enamel py-2 pr-2 pl-7 font-display text-lg text-ink transition-colors duration-300 hover:bg-sealed">
              {h.cta}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pulp text-enamel transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
            </button>
            <button type="button" onClick={() => open({ need: "pain", doctor: "aditya", source: "home hero, tooth hurts" })} className="inline-flex min-h-14 items-center rounded-full border border-enamel/40 px-7 font-display text-lg text-enamel transition-colors duration-300 hover:border-enamel hover:bg-enamel/10">
              {h.pain}
            </button>
          </motion.div>
        </motion.div>

        {/* floating chips: real facts only */}
        <motion.div
          className="absolute right-5 bottom-5 hidden items-center gap-3 rounded-full bg-enamel/95 py-2 pr-5 pl-2 shadow-[0_10px_40px_-12px_rgba(31,11,13,0.45)] sm:flex md:right-8 md:bottom-8"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.3 }}
        >
          <span className="flex -space-x-3">
            {[doctors.aditya, doctors.kavitha].map((d) => (
              <span key={d.id} className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-enamel bg-dentin">
                <Image src={d.photo} alt="" fill sizes="44px" className="object-cover object-top" />
              </span>
            ))}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[1.02rem] text-ink">{h.chipDoctors}</span>
            <span className="block text-xs text-muted">{h.chipDoctorsSub}</span>
          </span>
        </motion.div>
        <motion.div
          className="absolute top-5 right-5 flex items-center gap-2 rounded-full bg-enamel/95 px-4 py-2.5 shadow-[0_10px_40px_-12px_rgba(31,11,13,0.45)] md:top-8 md:right-8"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.45 }}
        >
          <span className="tracking-[0.1em] text-sealed-deep" aria-hidden>★★★★★</span>
          <span className="text-sm text-ink">{h.chipReviews}</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
