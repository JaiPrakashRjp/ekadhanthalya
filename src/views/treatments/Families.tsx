import { treatmentsPage } from "@/content/treatments";
import { doctors, treatments } from "@/content/site";
import { Photo } from "@/components/plate";
import { BookButton } from "@/components/ui";

const L = treatmentsPage.labels;

/** Save your tooth: a sticky doctor column beside a plate legend of treatments (label, leader line, text). */
export function SaveFamily() {
  const f = treatmentsPage.families.save;
  const doc = doctors.aditya;
  const items = treatments.filter((t) => t.family === "save");
  return (
    <section id="save" aria-labelledby="save-title" className="scroll-mt-20 border-b-[1.5px] border-ink">
      <div className="container-plate grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="legend text-pulp">{f.kicker}</p>
            <h2 id="save-title" className="mt-3 text-h2 font-bold">{f.title}</h2>
            <p className="mt-5 max-w-[44ch] text-lead text-muted">{f.body}</p>
            <div className="mt-8 grid grid-cols-2 items-end gap-4 md:grid-cols-1 lg:grid-cols-2">
              <Photo
                src={doc.photo}
                alt={doc.photoAlt}
                fig={f.fig}
                caption={doc.short}
                w={4}
                h={5}
                sizes="(min-width: 768px) 14vw, 40vw"
                imgClassName="object-top"
              />
              <div>
                <p className="font-display text-xl font-semibold leading-tight">{doc.name}</p>
                <p className="legend mt-2 text-muted">{doc.degrees} · {doc.specialty}</p>
                <p className="legend mt-1 text-muted">KDC {doc.kdc}</p>
              </div>
            </div>
          </div>
        </div>

        <ol className="md:col-span-8 md:col-start-5">
          {items.map((t) => {
            const copy = treatmentsPage.treatments[t.id];
            const rows: [string, React.ReactNode][] = [
              [L.what, copy.what],
              [L.expect, copy.expect],
              [L.who, `${doc.name}, ${doc.specialty}`],
            ];
            return (
              <li key={t.id} id={t.id} className="scroll-mt-24 border-t-[1.5px] border-ink py-8 first:pt-6 md:py-10">
                <article aria-labelledby={`${t.id}-title`}>
                  <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                    <h3 id={`${t.id}-title`} className="text-h3 font-bold">{t.name}</h3>
                    <div className="hidden sm:block">
                      <BookButton need={t.need} doctor={t.doctor} source={`treatments page, ${t.name}`} tone="pulp" variant="line">
                        {copy.book}
                      </BookButton>
                    </div>
                  </div>
                  <p className="legend mt-5 text-pulp">{L.problem}</p>
                  <p data-reveal className="mt-2 max-w-[52ch] font-display text-[1.45rem] font-semibold leading-snug text-ink">
                    &ldquo;{t.problem}&rdquo;
                  </p>
                  <dl className="mt-6 grid gap-4">
                    {rows.map(([label, body]) => (
                      <div key={label} className="grid gap-1.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5">
                        <dt className="legend flex items-center gap-2 text-muted sm:h-[1.6em]">
                          <span className="shrink-0">{label}</span>
                          <span aria-hidden className="hidden h-px flex-1 bg-rule sm:block" />
                        </dt>
                        <dd className="max-w-[62ch]">{body}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-6 sm:hidden">
                    <BookButton need={t.need} doctor={t.doctor} source={`treatments page, ${t.name}`} tone="pulp" variant="line" className="w-full">
                      {copy.book}
                    </BookButton>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Rebuild your smile: a ruled table, one row per treatment, columns labelled once on wide screens. */
export function RebuildFamily() {
  const f = treatmentsPage.families.rebuild;
  const doc = doctors.kavitha;
  const items = treatments.filter((t) => t.family === "rebuild");
  const cols = [L.problem, L.what, L.expect];
  return (
    <section id="rebuild" aria-labelledby="rebuild-title" className="scroll-mt-20 border-b-[1.5px] border-ink">
      <div className="container-plate py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <p className="legend text-muted">{f.kicker}</p>
            <h2 id="rebuild-title" className="mt-3 text-h2 font-bold">{f.title}</h2>
            <p className="mt-5 max-w-[52ch] text-lead text-muted">{f.body}</p>
          </div>
          <div className="grid grid-cols-2 items-end gap-4 md:col-span-4 md:col-start-9">
            <div className="text-right">
              <p className="font-display text-xl font-semibold leading-tight">{doc.name}</p>
              <p className="legend mt-2 text-muted">{doc.degrees} · {doc.specialty}</p>
              <p className="legend mt-1 text-muted">KDC {doc.kdc}</p>
            </div>
            <Photo
              src={doc.photo}
              alt={doc.photoAlt}
              fig={f.fig}
              caption={doc.short}
              w={4}
              h={5}
              sizes="(min-width: 768px) 12vw, 36vw"
              imgClassName="object-top"
            />
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <div aria-hidden className="legend hidden grid-cols-12 gap-6 border-b-[1.5px] border-ink pb-3 text-muted lg:grid">
            <span className="col-span-3">{L.who} · {doc.short}</span>
            {cols.map((c) => (
              <span key={c} className="col-span-3">{c}</span>
            ))}
          </div>
          <ol>
            {items.map((t, i) => {
              const copy = treatmentsPage.treatments[t.id];
              const cells = [`“${t.problem}”`, copy.what, copy.expect];
              return (
                <li
                  key={t.id}
                  id={t.id}
                  data-reveal
                  style={{ ["--rd" as string]: `${i * 60}ms` }}
                  className="scroll-mt-24 border-b border-rule py-8 first:border-t-[1.5px] first:border-t-ink lg:first:border-t-0 lg:py-10"
                >
                  <article aria-labelledby={`${t.id}-title`} className="grid gap-5 lg:grid-cols-12 lg:gap-6">
                    <div className="lg:col-span-3">
                      <h3 id={`${t.id}-title`} className="text-h3 font-bold">{t.name}</h3>
                      <p className="legend mt-2 text-muted">{doc.name} · {doc.specialty}</p>
                      <div className="mt-5 hidden lg:block">
                        <BookButton need={t.need} doctor={t.doctor} source={`treatments page, ${t.name}`} variant="line">
                          {copy.book}
                        </BookButton>
                      </div>
                    </div>
                    {cells.map((body, ci) => (
                      <div key={cols[ci]} className="grid gap-1.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5 lg:col-span-3 lg:block">
                        <p className="legend text-muted lg:sr-only">{cols[ci]}</p>
                        <p className={ci === 0 ? "font-display text-[1.3rem] font-semibold leading-snug" : "max-w-[62ch]"}>{body}</p>
                      </div>
                    ))}
                    <div className="lg:hidden">
                      <BookButton need={t.need} doctor={t.doctor} source={`treatments page, ${t.name}`} variant="line" className="w-full sm:w-auto">
                        {copy.book}
                      </BookButton>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
