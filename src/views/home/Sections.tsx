"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { home } from "@/content/home";
import { clinic, doctors, photos, reviews, type DoctorId } from "@/content/site";
import { useBooking } from "@/components/booking/BookingProvider";
import { telHref } from "@/lib/whatsapp";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -12% 0px" },
};

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`legend inline-flex items-center gap-2 ${light ? "text-sealed" : "text-sealed-deep"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-sealed" : "bg-pulp"}`} />
      {children}
    </p>
  );
}

function Circle({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg transition-transform duration-500 group-hover:rotate-[-45deg] ${
        light ? "bg-enamel text-ink" : "bg-pulp text-enamel"
      }`}
    >
      →
    </span>
  );
}

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-3 rounded-full border border-ink/15 py-1.5 pr-1.5 pl-5 font-display text-[1rem] transition-colors duration-300 hover:border-ink">
      {children}
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-enamel transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
    </Link>
  );
}

export function TrustStrip() {
  return (
    <section aria-label="Why patients trust us" className="container-plate py-8 md:py-10">
      <ul className="flex flex-wrap justify-center gap-2.5">
        {home.trust.map((t, i) => (
          <motion.li
            key={t}
            {...rise}
            transition={{ duration: 0.9, ease, delay: i * 0.08 }}
            className="rounded-full border border-rule bg-card px-5 py-2.5 text-sm text-ink"
          >
            {t}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

export function Doors() {
  const d = home.doors;
  const open = useBooking();
  const cards = [
    { ...d.pain, need: "pain" as const, doctor: "aditya" as DoctorId, img: doctors.aditya.photo, dark: true },
    { ...d.rebuild, need: "crown" as const, doctor: "kavitha" as DoctorId, img: "/photos/stock/smile-closeup-1.webp", dark: false },
  ];
  return (
    <section aria-labelledby="doors-title" className="container-plate py-12 md:py-20">
      <motion.h2 id="doors-title" {...rise} transition={{ duration: 1, ease }} className="text-h2 font-light">
        {d.title}
      </motion.h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
        {cards.map((c, i) => (
          <motion.button
            key={c.title}
            type="button"
            onClick={() => open({ need: c.need, doctor: c.doctor, source: `home, ${c.title}` })}
            {...rise}
            transition={{ duration: 1, ease, delay: i * 0.12 }}
            className={`group relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-7 text-left md:min-h-[520px] md:p-10 ${
              c.dark ? "bg-pulp text-enamel" : "bg-gum text-ink"
            }`}
          >
            <span className="relative z-10 flex items-start justify-between gap-4">
              <span className={`legend ${c.dark ? "text-sealed" : "text-pulp"}`}>{c.kicker}</span>
              <Circle light={c.dark} />
            </span>
            <span className={`absolute ${c.dark ? "right-0 bottom-0 h-[78%] w-[50%]" : "right-0 bottom-0 h-[58%] w-[46%]"} overflow-hidden ${c.dark ? "rounded-tl-[var(--radius-card)]" : "rounded-tl-[var(--radius-card)]"}`}>
              <Image src={c.img} alt="" fill sizes="(min-width: 768px) 30vw, 60vw" className={`object-cover transition-transform duration-[1400ms] ease-[var(--ease-reveal)] group-hover:scale-105 ${c.dark ? "object-top" : "object-center"}`} />
            </span>
            <span className="relative z-10 max-w-[52%] md:max-w-[48%]">
              <span className="block font-display text-[clamp(2rem,1.4rem+2vw,3.2rem)] leading-[1.02] font-light tracking-[-0.02em]">{c.title}</span>
              <span className={`mt-4 block text-[0.98rem] ${c.dark ? "text-enamel/80" : "text-muted"}`}>{c.body}</span>
              <span className={`mt-5 block text-xs tracking-[0.08em] uppercase ${c.dark ? "text-sealed" : "text-pulp"}`}>{c.who}</span>
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

export function About() {
  const a = home.about;
  return (
    <section aria-labelledby="about-title" className="container-plate py-12 md:py-20">
      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
        <motion.div {...rise} transition={{ duration: 1.1, ease }} className="relative md:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
            <Image src={photos.consultation.src} alt={photos.consultation.alt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-[var(--radius-card-sm)] bg-card p-4 shadow-[0_20px_50px_-20px_rgba(31,11,13,0.35)] md:left-auto md:-right-8 md:w-[300px]">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-dentin">
              <Image src={doctors.aditya.photo} alt="" fill sizes="56px" className="object-cover object-top" />
            </span>
            <span className="leading-snug">
              <span className="block font-display text-[1.05rem]">“{doctors.aditya.award?.title}”</span>
              <span className="block text-xs text-muted">{doctors.aditya.award?.event}, {doctors.aditya.award?.date}</span>
            </span>
          </div>
        </motion.div>
        <div className="mt-8 md:col-span-6 md:mt-0">
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <motion.h2 id="about-title" {...rise} transition={{ duration: 1, ease }} className="mt-4 text-h2 font-light">
            {a.title}
          </motion.h2>
          <motion.p {...rise} transition={{ duration: 1, ease, delay: 0.1 }} className="mt-6 max-w-[52ch] text-lead text-muted">
            {a.body}
          </motion.p>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {a.facts.map((f, i) => (
              <motion.div key={f.label} {...rise} transition={{ duration: 1, ease, delay: 0.15 + i * 0.08 }} className="rounded-[var(--radius-card-sm)] bg-dentin p-4 md:p-5">
                <span className="block font-display text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-none font-light text-pulp">{f.value}</span>
                <span className="mt-2 block text-[0.8rem] leading-snug text-muted">{f.label}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-8"><MoreLink href="/doctors/">{a.more}</MoreLink></div>
        </div>
      </div>
    </section>
  );
}

export function Treatments() {
  const t = home.treatments;
  return (
    <section aria-labelledby="treat-title" className="px-3 py-6 md:px-5">
      <div className="rounded-[var(--radius-card)] bg-xray px-5 py-14 text-enamel md:px-12 md:py-20">
        <div className="mx-auto max-w-[1264px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow light>{t.eyebrow}</Eyebrow>
              <motion.h2 id="treat-title" {...rise} transition={{ duration: 1, ease }} className="mt-4 text-h2 font-light">
                {t.title}
              </motion.h2>
            </div>
            <Link href="/treatments/" className="group inline-flex items-center gap-3 rounded-full border border-enamel/25 py-1.5 pr-1.5 pl-5 font-display transition-colors duration-300 hover:border-enamel">
              {t.more}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-enamel text-ink transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            {t.items.map((it, i) => {
              const span = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4"][i];
              return (
                <motion.div key={it.id} {...rise} transition={{ duration: 1, ease, delay: (i % 3) * 0.08 }} className={`${i === 0 ? "col-span-2" : ""} ${span}`}>
                  <Link href={`/treatments/#${it.id}`} className={`group relative block h-full overflow-hidden rounded-[var(--radius-card-sm)] ${i === 0 ? "min-h-[360px] md:min-h-[560px]" : "min-h-[220px] md:min-h-[270px]"}`}>
                    <Image src={it.img} alt={it.alt} fill sizes={i === 0 ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 30vw, 50vw"} className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-reveal)] group-hover:scale-[1.06]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-xray/85 via-xray/15 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-6">
                      <span>
                        <span className={`block font-display font-light leading-tight ${i === 0 ? "text-[2.2rem] md:text-[2.8rem]" : "text-[1.25rem] md:text-[1.6rem]"}`}>{it.name}</span>
                        <span className="mt-1 block text-xs text-enamel/75 md:text-sm">{it.note}</span>
                      </span>
                      <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-enamel text-ink transition-transform duration-500 group-hover:rotate-[-45deg] sm:flex">→</span>
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DoctorsBlock() {
  const d = home.doctors;
  const open = useBooking();
  return (
    <section aria-labelledby="docs-title" className="container-plate py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <motion.h2 id="docs-title" {...rise} transition={{ duration: 1, ease }} className="mt-4 text-h2 font-light">{d.title}</motion.h2>
        </div>
        <MoreLink href="/doctors/">{d.more}</MoreLink>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {(["aditya", "kavitha"] as DoctorId[]).map((id, i) => {
          const doc = doctors[id];
          return (
            <motion.article key={id} {...rise} transition={{ duration: 1.1, ease, delay: i * 0.12 }} className="group relative overflow-hidden rounded-[var(--radius-card)] bg-dentin">
              <div className="relative aspect-[4/5] md:aspect-[5/6]">
                <Image src={doc.photo} alt={doc.photoAlt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover object-top transition-transform duration-[1400ms] ease-[var(--ease-reveal)] group-hover:scale-[1.04]" />
              </div>
              <div className="absolute inset-x-3 bottom-3 rounded-[var(--radius-card-sm)] bg-enamel/95 p-5 md:inset-x-4 md:bottom-4 md:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.12em] text-pulp uppercase">{doc.specialty} · {doc.degrees}</p>
                    <h3 className="mt-1.5 text-[1.9rem] font-light leading-tight">{doc.name}</h3>
                    <p className="mt-1 text-sm text-muted">{doc.role} · {doc.experience} · KDC {doc.kdc}</p>
                  </div>
                  <button type="button" onClick={() => open({ need: id === "aditya" ? "pain" : "crown", doctor: id, source: "home, doctors" })} aria-label={`Book with ${doc.name}`} className="group/b flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pulp text-enamel transition-colors hover:bg-pulp-deep">
                    <span className="transition-transform duration-500 group-hover/b:rotate-[-45deg]">→</span>
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export function ReviewsBlock() {
  const r = home.reviews;
  return (
    <section aria-labelledby="reviews-title" className="px-3 py-6 md:px-5">
      <div className="rounded-[var(--radius-card)] bg-gum px-5 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1264px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{r.eyebrow}</Eyebrow>
              <motion.h2 id="reviews-title" {...rise} transition={{ duration: 1, ease }} className="mt-4 text-h2 font-light">{r.title}</motion.h2>
            </div>
            <a href={clinic.reviewsUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full border border-ink/15 bg-card py-1.5 pr-1.5 pl-5 font-display transition-colors hover:border-ink">
              {r.more}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-enamel transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
            </a>
          </div>
          <div className="mt-10 columns-1 gap-4 md:columns-2 lg:columns-3">
            {reviews.map((rv, i) => (
              <motion.figure key={rv.name} {...rise} transition={{ duration: 1, ease, delay: (i % 3) * 0.08 }} className="mb-4 break-inside-avoid rounded-[var(--radius-card-sm)] bg-card p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="tracking-[0.12em] text-sealed-deep" aria-label="5 out of 5 stars">★★★★★</span>
                  <span className="rounded-full bg-dentin px-3 py-1 text-xs text-muted">{rv.tag}</span>
                </div>
                <blockquote className="mt-4 text-[1.02rem] leading-relaxed text-ink"><p>{rv.text}</p></blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pulp font-display text-enamel">{rv.name[0].toUpperCase()}</span>
                  <span className="leading-tight">
                    <span className="block font-display">{rv.name}</span>
                    <span className="block text-xs text-muted">{rv.meta} · Google</span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClinicBlock() {
  const c = home.clinic;
  const pics = [photos.reception, photos.entrance, photos.operatory];
  return (
    <section aria-labelledby="clinic-title" className="container-plate py-16 md:py-24">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <motion.h2 id="clinic-title" {...rise} transition={{ duration: 1, ease }} className="mt-4 text-h2 font-light">{c.title}</motion.h2>
          <p className="mt-5 max-w-[42ch] text-lead text-muted">{c.body}</p>
          <div className="mt-8"><MoreLink href="/clinic/">{c.more}</MoreLink></div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:col-span-7 md:gap-4">
          {pics.map((p, i) => (
            <motion.div
              key={p.src}
              {...rise}
              transition={{ duration: 1.1, ease, delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-[var(--radius-card-sm)] ${i === 1 ? "row-span-2" : ""} ${i === 1 ? "min-h-[360px] md:min-h-[520px]" : "aspect-[4/3]"}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-reveal)] hover:scale-105" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const c = home.cta;
  const open = useBooking();
  return (
    <section aria-labelledby="cta-title" className="px-3 pt-6 pb-10 md:px-5 md:pb-14">
      <motion.div {...rise} transition={{ duration: 1.1, ease }} className="relative overflow-hidden rounded-[var(--radius-card)] bg-pulp text-enamel">
        <div className="grid md:grid-cols-2">
          <div className="relative z-10 p-8 md:p-14 lg:p-20">
            <h2 id="cta-title" className="text-h2 font-light">{c.title}</h2>
            <p className="mt-5 max-w-[42ch] text-lead text-enamel/80">{c.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button type="button" onClick={() => open({ source: "home, final" })} className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-enamel py-2 pr-2 pl-7 font-display text-lg text-ink transition-colors hover:bg-sealed">
                {c.button}
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pulp text-enamel transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
              </button>
              <a href={telHref} className="inline-flex min-h-14 items-center rounded-full border border-enamel/40 px-7 font-display text-lg transition-colors hover:border-enamel hover:bg-enamel/10">
                {c.call} · {clinic.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="relative min-h-[320px] md:min-h-full">
            <Image src="/photos/stock/couple-2.webp" alt="A young couple laughing together" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[center_30%]" />
            <div className="absolute inset-0 bg-gradient-to-r from-pulp via-pulp/10 to-transparent md:via-transparent" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
