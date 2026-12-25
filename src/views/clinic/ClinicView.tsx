import { clinicPage } from "@/content/clinic";
import { clinic } from "@/content/site";
import { PageHeader } from "@/components/PageHeader";
import { ButtonLink } from "@/components/plate";
import { BookButton } from "@/components/ui";
import { MarkFigure } from "./MarkFigure";
import { Noticed } from "./Noticed";
import { Walk } from "./Walk";

function TheName() {
  const n = clinicPage.name;
  return (
    <section aria-labelledby="name-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate py-16 md:py-24">
        <h2 id="name-title" className="max-w-3xl text-h2 font-bold">{n.title}</h2>

        {/* The word, then its parts as a written-out formula */}
        <div className="mt-12 border-t-[1.5px] border-ink pt-8 md:mt-16">
          <p data-reveal lang="sa-Latn" className="font-display text-[clamp(2.6rem,1rem+7vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.02em] break-words text-pulp">
            {n.word}
          </p>
          <div className="mt-8 flex flex-wrap items-start gap-x-4 gap-y-6 md:mt-10 md:gap-x-6">
            {n.parts.map((p, i) => (
              <div key={p.term} data-reveal style={{ ["--rd" as string]: `${120 + i * 90}ms` }} className="flex items-start gap-4 md:gap-6">
                {i > 0 && <span aria-hidden className="font-display text-h3 font-semibold text-muted">+</span>}
                <div>
                  <p lang="sa-Latn" className="font-display text-h3 font-semibold">{p.term}</p>
                  <span aria-hidden data-reveal="rule" className="mt-2 block h-[1.5px] w-full bg-ink" />
                  <p className="legend mt-2 text-muted">{p.gloss}</p>
                </div>
              </div>
            ))}
            <div data-reveal style={{ ["--rd" as string]: "400ms" }} className="flex items-start gap-4 md:gap-6">
              <span aria-hidden className="font-display text-h3 font-semibold text-muted">=</span>
              <p className="font-display text-h3 font-semibold text-pulp">{n.meaning}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-12 md:gap-8">
          {n.body.map((b, i) => (
            <p key={i} data-reveal style={{ ["--rd" as string]: `${i * 90}ms` }} className={`max-w-[56ch] text-lead ${i === 0 ? "md:col-span-5" : "md:col-span-6 md:col-start-7"}`}>
              {b}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisitedUs() {
  const r = clinicPage.review;
  return (
    <section aria-labelledby="visited-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate grid gap-6 py-12 md:grid-cols-12 md:items-center md:gap-8 md:py-16">
        <h2 id="visited-title" className="text-h3 font-bold md:col-span-3">{r.title}</h2>
        <p className="max-w-[52ch] md:col-span-5">{r.body}</p>
        <div className="md:col-span-4 md:justify-self-end">
          <ButtonLink href={clinic.reviewsUrl} variant="line" external>{r.cta}</ButtonLink>
        </div>
      </div>
    </section>
  );
}

function Close() {
  const c = clinicPage.close;
  return (
    <section aria-labelledby="close-title">
      <div className="container-plate grid gap-8 py-16 md:grid-cols-12 md:items-end md:py-24">
        <div className="md:col-span-6">
          <h2 id="close-title" className="text-h2 font-bold">{c.title}</h2>
          <p className="mt-5 max-w-[46ch] text-lead text-muted">{c.body}</p>
        </div>
        <div className="grid gap-2.5 md:col-span-5 md:col-start-8">
          <BookButton need="checkup" doctor="either" source="clinic page, closing">{c.book}</BookButton>
          <BookButton need="pain" doctor="aditya" source="clinic page, tooth hurts" tone="pulp" variant="line">{c.pain}</BookButton>
          <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-12 w-fit items-center gap-2 font-display text-lg font-semibold underline decoration-rule decoration-[1.5px] underline-offset-[6px] hover:decoration-ink">
            {c.directions} <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function ClinicView() {
  const h = clinicPage.header;
  return (
    <>
      <PageHeader plate={h.plate} title={h.title} lead={h.lead} image={{ src: "/photos/reception.webp", alt: "Reception at Ekadanttalaya with the backlit sign, a cream desk and a sofa" }}>
        <MarkFigure />
      </PageHeader>
      <TheName />
      <Walk />
      <Noticed />
      <VisitedUs />
      <Close />
    </>
  );
}
