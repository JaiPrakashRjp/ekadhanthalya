"use client";

import type { DoctorId, NeedId } from "@/content/site";
import { useBooking } from "./booking/BookingProvider";
import { Arrow, base, fill, line, type Tone } from "./plate";

/** Opens the booking picker preset to a need and doctor. */
export function BookButton({
  children, need, doctor, source, tone = "ink", variant = "fill", className = "",
}: { children: React.ReactNode; need?: NeedId; doctor?: DoctorId | "either"; source: string; tone?: Tone; variant?: "fill" | "line"; className?: string }) {
  const open = useBooking();
  return (
    <button type="button" onClick={() => open({ need, doctor, source })} className={`${base} ${variant === "fill" ? fill[tone] : line[tone]} ${className}`}>
      {children}
      <Arrow />
    </button>
  );
}

/** One of the two doors: a full-width drawn row that routes to a specialist. */
export function Door({
  label, to, need, doctor, source, pain = false,
}: { label: string; to: string; need: NeedId; doctor: DoctorId; source: string; pain?: boolean }) {
  const open = useBooking();
  return (
    <button
      type="button"
      onClick={() => open({ need, doctor, source })}
      className={`group flex min-h-[72px] w-full flex-col items-start justify-between gap-1 border-b px-1 py-4 text-left sm:flex-row sm:items-center sm:gap-4 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-ui)] ${
        pain ? "border-pulp/30 text-pulp hover:border-pulp" : "border-ink/20 text-ink hover:border-ink"
      }`}
    >
      <span className="font-display text-[1.6rem] font-light leading-tight tracking-tight transition-transform duration-[var(--duration-base)] ease-[var(--ease-reveal)] group-hover:translate-x-2">{label}</span>
      <span className="legend flex shrink-0 items-center gap-2 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-ui)] group-hover:translate-x-1">
        <span aria-hidden>→</span> {to}
      </span>
    </button>
  );
}

