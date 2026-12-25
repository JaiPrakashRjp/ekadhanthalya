"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { dur, ease } from "@/lib/motion";
import { BookingPicker } from "./BookingPicker";
import type { BookingPreset } from "./BookingProvider";

export function BookingSheet({ preset, onClose }: { preset: BookingPreset | null; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (!preset) return;
    opener.current = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("button, a, input")?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = [...panel.current.querySelectorAll<HTMLElement>("button:not([disabled]), a, input")];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [preset, onClose]);

  return (
    <AnimatePresence>
      {preset && (
        <motion.div key="booking" className="fixed inset-0 z-[70]" data-lenis-prevent>
          <motion.button
            type="button"
            aria-label="Close booking"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-xray/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: dur.fast } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            className="absolute inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto rounded-t-[20px] bg-enamel md:rounded-none px-5 pt-5 pb-[calc(24px+env(safe-area-inset-bottom))] md:inset-y-0 md:right-0 md:left-auto md:max-h-none md:w-[520px] md:border-l md:border-rule md:px-10 md:pt-8"
            initial={{ y: "100%" }}
            animate={{ y: 0, transition: { duration: dur.base, ease: ease.reveal } }}
            exit={{ y: "100%", transition: { duration: dur.fast, ease: ease.exit } }}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="legend text-muted">Book on WhatsApp</p>
                <h2 id="booking-title" className="sr-only">Book an appointment</h2>
              </div>
              <button type="button" onClick={onClose} className="min-h-11 rounded-full border border-ink/30 px-5 text-sm hover:bg-ink hover:text-enamel">
                Close
              </button>
            </div>
            <BookingPicker
              key={JSON.stringify(preset)}
              need={preset.need}
              doctor={preset.doctor}
              source={preset.source}
              onSent={onClose}
              idPrefix="sheet"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
