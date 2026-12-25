"use client";

import { clinic } from "@/content/site";
import { bookingMessage, telHref, waHref } from "@/lib/whatsapp";

/** Phone-only bar, always present: WhatsApp first, then Call, then Directions. */
export function ActionBar() {
  const btn = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 font-display text-[1rem]";
  return (
    <nav
      aria-label="Contact the clinic"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-rule bg-enamel pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a href={waHref(bookingMessage({ source: "mobile bar" }))} target="_blank" rel="noopener noreferrer" className={`${btn} bg-pulp text-enamel`}>
        WhatsApp
      </a>
      <a href={telHref} className={`${btn} border-r border-rule text-ink`}>
        Call
      </a>
      <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${btn} text-ink`}>
        Directions
      </a>
    </nav>
  );
}
