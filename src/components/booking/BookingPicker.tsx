"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { doctors, needs, type DoctorId, type NeedId } from "@/content/site";
import { bookingMessage, waHref } from "@/lib/whatsapp";
import { dur, ease } from "@/lib/motion";

const DAYS = ["Today", "Tomorrow", "This week"] as const;
const SLOTS = ["Morning", "Evening"] as const;

type Props = {
  need?: NeedId;
  doctor?: DoctorId | "either";
  source?: string;
  onSent?: () => void;
  idPrefix?: string;
};

/** Three short steps that write a WhatsApp message. Nothing is sent to a server. */
export function BookingPicker({ need: needIn, doctor: docIn, source = "website", onSent, idPrefix = "bk" }: Props) {
  const [step, setStep] = useState(needIn ? (docIn ? 3 : 2) : 1);
  const [need, setNeed] = useState<NeedId | undefined>(needIn);
  const [doctor, setDoctor] = useState<DoctorId | "either">(docIn ?? "either");
  const [day, setDay] = useState<(typeof DAYS)[number]>("Today");
  const [slot, setSlot] = useState<(typeof SLOTS)[number]>("Evening");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState(false);

  const pickNeed = (id: NeedId) => {
    setNeed(id);
    setDoctor(needs.find((n) => n.id === id)?.doctor ?? "either");
    setStep(2);
  };

  const href = waHref(
    bookingMessage({ need, doctor, when: `${day}, ${slot.toLowerCase()}`, name: name.trim(), note: note.trim(), source }),
  );

  const send = (e: React.MouseEvent) => {
    if (name.trim().length < 2) {
      e.preventDefault();
      setError(true);
      document.getElementById(`${idPrefix}-name`)?.focus();
      return;
    }
    onSent?.();
  };

  const chip = (on: boolean) =>
    `min-h-12 rounded-full border px-5 py-2.5 text-left text-[0.95rem] font-medium transition-colors duration-[var(--duration-fast)] ${
      on ? "border-pulp bg-pulp text-enamel" : "border-rule bg-enamel text-ink hover:border-ink"
    }`;

  return (
    <div>
      <ol className="legend mb-6 flex gap-4 text-muted" aria-label="Steps">
        {["Need", "Doctor", "Time & name"].map((s, i) => (
          <li key={s} className={step === i + 1 ? "text-ink" : ""}>
            <button type="button" disabled={i + 1 > step} onClick={() => setStep(i + 1)} className="disabled:cursor-default">
              {i + 1} · {s}
            </button>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0, transition: { duration: dur.fast, ease: ease.ui } }}
          exit={{ opacity: 0, transition: { duration: 0.15, ease: ease.exit } }}
        >
          {step === 1 && (
            <fieldset>
              <legend className="font-display text-h3 font-light">What do you need?</legend>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {needs.map((n) => (
                  <button key={n.id} type="button" onClick={() => pickNeed(n.id)} className={chip(need === n.id)}>
                    {n.label}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend className="font-display text-h3 font-light">Who would you like to see?</legend>
              <div className="mt-5 grid gap-2">
                {(["aditya", "kavitha"] as DoctorId[]).map((id) => {
                  const d = doctors[id];
                  return (
                    <button key={id} type="button" onClick={() => { setDoctor(id); setStep(3); }} className={`${chip(doctor === id)} flex items-center gap-4`}>
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-dentin">
                        <Image src={d.photo} alt="" fill sizes="48px" className="object-cover object-top" />
                      </span>
                      <span>
                        <span className="block">{d.name}</span>
                        <span className={`legend ${doctor === id ? "text-enamel/75" : "text-muted"}`}>{d.degrees} · {d.specialty}</span>
                      </span>
                    </button>
                  );
                })}
                <button type="button" onClick={() => { setDoctor("either"); setStep(3); }} className={chip(doctor === "either")}>
                  Either doctor
                </button>
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <div className="grid gap-6">
              <fieldset>
                <legend className="font-display text-h3 font-light">When suits you?</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {DAYS.map((d) => (
                    <button key={d} type="button" aria-pressed={day === d} onClick={() => setDay(d)} className={chip(day === d)}>{d}</button>
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SLOTS.map((s) => (
                    <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)} className={chip(slot === s)}>{s}</button>
                  ))}
                </div>
              </fieldset>
              <label htmlFor={`${idPrefix}-name`} className="block">
                <span className="legend text-muted">Your name</span>
                <input
                  id={`${idPrefix}-name`}
                  value={name}
                  onChange={(e) => { setName(e.target.value); setError(false); }}
                  autoComplete="name"
                  aria-invalid={error}
                  aria-describedby={error ? `${idPrefix}-name-err` : undefined}
                  className="mt-1 block min-h-12 w-full border-0 border-b border-ink/40 bg-transparent px-0 text-lg outline-none focus-visible:border-pulp focus-visible:outline-none"
                />
                {error && <span id={`${idPrefix}-name-err`} className="mt-1 block text-sm text-pulp">Please add your name so the clinic knows who is writing.</span>}
              </label>
              <label htmlFor={`${idPrefix}-note`} className="block">
                <span className="legend text-muted">Anything we should know? (optional)</span>
                <input
                  id={`${idPrefix}-note`}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="For example: pain for 3 days, swelling on the left"
                  className="mt-1 block min-h-12 w-full border-0 border-b border-rule bg-transparent px-0 text-lg outline-none placeholder:text-muted/70 focus-visible:border-pulp focus-visible:outline-none"
                />
              </label>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={send}
                className="group inline-flex min-h-14 items-center justify-between gap-6 rounded-full bg-pulp px-8 font-display text-lg text-enamel transition-colors duration-[var(--duration-fast)] hover:bg-pulp-deep"
              >
                Open WhatsApp
                <span aria-hidden className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-ui)] group-hover:translate-x-1">→</span>
              </a>
              <p className="text-sm text-muted">WhatsApp opens with your message written. Press send, and the front desk replies to confirm a time.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
