"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { clinic } from "@/content/site";
import { telHref } from "@/lib/whatsapp";
import { dur, ease } from "@/lib/motion";
import { useBooking } from "./booking/BookingProvider";
import { Wordmark } from "./Logo";

export const nav = [
  { href: "/treatments/", label: "Treatments" },
  { href: "/doctors/", label: "Doctors" },
  { href: "/clinic/", label: "The Clinic" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const open = useBooking();
  const [menu, setMenu] = useState(false);
  const [, setSolid] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenu(false); toggle.current?.focus(); }
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [menu]);

  const isActive = (href: string) => path?.startsWith(href.replace(/\/$/, ""));
  // On the home page the header floats over the hero photo until the visitor scrolls.
  const overHero = false;

  return (
    <header className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-[var(--duration-base)] ${overHero ? "border-transparent bg-transparent" : "border-rule bg-enamel"}`}>
      <div className="container-plate flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
        <Link href="/" aria-label={`${clinic.fullName}, home`} className="shrink-0">
          <Wordmark tone={overHero ? "light" : "ink"} />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`group relative block py-2 font-display text-[1.02rem] font-normal tracking-[0.04em] transition-colors duration-[var(--duration-base)] ${overHero ? "text-enamel" : "text-ink"}`}
                >
                  {n.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-current transition-transform duration-[var(--duration-fast)] ease-[var(--ease-ui)] ${
                      isActive(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={telHref} className={`hidden text-sm tracking-[0.06em] xl:block ${overHero ? "text-enamel/85 hover:text-enamel" : "text-ink hover:text-pulp"}`}>
            {clinic.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => open({ source: "header" })}
            className={`hidden min-h-11 items-center gap-3 rounded-full px-6 font-display text-[0.98rem] transition-colors duration-[var(--duration-fast)] sm:inline-flex ${overHero ? "bg-enamel text-ink hover:bg-sealed" : "bg-pulp text-enamel hover:bg-pulp-deep"}`}
          >
            Book on WhatsApp
          </button>
          <button
            ref={toggle}
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="site-menu"
            className={`flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm tracking-[0.12em] uppercase lg:hidden ${overHero ? "border-enamel/60 text-enamel" : "border-ink/30 text-ink"}`}
          >
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="site-menu"
            key="menu"
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-enamel px-5 pt-6 pb-[calc(28px+env(safe-area-inset-bottom))] md:top-[84px] lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: dur.fast, ease: ease.ui } }}
            exit={{ opacity: 0, transition: { duration: 0.15, ease: ease.exit } }}
            data-lenis-prevent
          >
            <nav aria-label="Main">
              <ul className="border-t border-rule">
                {[{ href: "/", label: "Home" }, ...nav].map((n) => (
                  <li key={n.href} className="border-b border-rule">
                    <Link href={n.href} onClick={() => setMenu(false)} className="flex min-h-16 items-baseline justify-between py-4 font-display text-[2.6rem] font-light leading-none text-ink">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 grid gap-2">
              <button type="button" onClick={() => { setMenu(false); open({ source: "menu" }); }} className="min-h-14 rounded-full bg-pulp font-display text-lg text-enamel">
                Book on WhatsApp
              </button>
              <a href={telHref} className="flex min-h-14 items-center justify-center rounded-full border border-ink/30 font-display text-lg">
                Call {clinic.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
