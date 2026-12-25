import Link from "next/link";
import { treatmentsPage } from "@/content/treatments";
import { doctors, type DoctorId } from "@/content/site";
import { BookButton, Door } from "@/components/ui";

/** Root canal, filling or extraction: a real comparison table on an X-ray band; stacked columns on phones. */
export function Compare() {
  const c = treatmentsPage.compare;
  const last = c.rows.length - 1;
  return (
    <section aria-labelledby="compare-title" className="on-xray bg-xray text-enamel">
      <div className="container-plate py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-6">
            <p className="legend text-xray-muted">{c.kicker}</p>
            <h2 id="compare-title" className="mt-3 text-h2 font-bold">{c.title}</h2>
          </div>
          <p className="max-w-[52ch] text-lead text-xray-muted md:col-span-5 md:col-start-8">{c.body}</p>
        </div>

        {/* wide screens: one table */}
        <table className="mt-14 hidden w-full table-fixed border-collapse text-left md:table">
          <thead>
            <tr className="border-b-[1.5px] border-enamel">
              <td className="w-[22%] pb-4" />
              {c.cols.map((col) => (
                <th key={col.id} scope="col" className="pb-4 pr-6 align-bottom font-display text-h3 font-bold">
                  {col.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r, ri) => (
              <tr key={r.label} className="border-b border-xray-2">
                <th scope="row" className="legend py-5 pr-6 align-top font-normal text-xray-muted">{r.label}</th>
                {r.cells.map((cell, ci) => (
                  <td
                    key={c.cols[ci].id}
                    className={`py-5 pr-6 align-top ${ri === last ? `font-display text-2xl font-semibold ${ci === 2 ? "text-xray-muted" : "text-sealed"}` : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* phones: one block per option */}
        <div className="mt-12 grid gap-10 md:hidden">
          {c.cols.map((col, ci) => (
            <div key={col.id} className="border-t-[1.5px] border-enamel pt-4">
              <h3 className="text-h3 font-bold">{col.name}</h3>
              <dl className="mt-4 grid gap-4">
                {c.rows.map((r, ri) => (
                  <div key={r.label}>
                    <dt className="legend text-xray-muted">{r.label}</dt>
                    <dd className={`mt-1 ${ri === last ? `font-display text-xl font-semibold ${ci === 2 ? "text-xray-muted" : "text-sealed"}` : ""}`}>
                      {r.cells[ci]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-[60ch] text-lead">{c.note}</p>
      </div>
    </section>
  );
}

/** Why a specialist: a two-column ledger split by a drawn rule, then the two branches of this clinic. */
export function Specialist() {
  const s = treatmentsPage.specialist;
  const cols = [s.general, s.mds];
  return (
    <section aria-labelledby="specialist-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-4">
          <p className="legend text-muted">{s.kicker}</p>
          <h2 id="specialist-title" className="mt-3 text-h2 font-bold">{s.title}</h2>
          <p className="mt-5 max-w-[44ch] text-lead text-muted">{s.body}</p>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <div className="grid border-y-[1.5px] border-ink sm:grid-cols-2">
            {cols.map((col, i) => (
              <div key={col.label} className={`py-6 sm:px-6 ${i === 0 ? "border-b border-rule sm:border-r-[1.5px] sm:border-b-0 sm:border-r-ink sm:pl-0" : "sm:pr-0"}`}>
                <p className={`legend ${i === 1 ? "text-ink" : "text-muted"}`}>{col.label}</p>
                <ul className="mt-4 grid gap-3">
                  {col.points.map((pt) => (
                    <li key={pt} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-2">
                      <span aria-hidden className={`mt-[0.8em] h-[1.5px] w-3 ${i === 1 ? "bg-ink" : "bg-rule"}`} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="mt-10 text-[1.6rem] font-bold leading-tight">{s.branchesTitle}</h3>
          <ul className="mt-4">
            {(["aditya", "kavitha"] as DoctorId[]).map((id) => {
              const d = doctors[id];
              return (
                <li key={id} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-5">
                  <p>
                    <span className="block font-display text-xl font-semibold">{d.name}</span>
                    <span className={`legend ${id === "aditya" ? "text-pulp" : "text-muted"}`}>MDS · {d.specialty}</span>
                  </p>
                  <p className="text-muted">{s.branches[id]}</p>
                </li>
              );
            })}
          </ul>
          <Link
            href="/doctors/"
            className="mt-8 inline-flex min-h-12 items-center gap-2 font-display text-lg font-semibold underline decoration-rule decoration-[1.5px] underline-offset-[6px] hover:decoration-ink"
          >
            {s.more} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/** What affects the cost: a figure panel of leader-line callouts. No prices anywhere. */
export function Cost() {
  const c = treatmentsPage.cost;
  return (
    <section aria-labelledby="cost-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate grid gap-10 py-16 md:grid-cols-12 md:items-start md:gap-8 md:py-24">
        <div className="md:col-span-5">
          <p className="legend text-muted">{c.kicker}</p>
          <h2 id="cost-title" className="mt-3 text-h2 font-bold">{c.title}</h2>
          <p className="mt-5 max-w-[46ch] text-lead">{c.body}</p>
        </div>
        <figure className="plate-grid border border-rule p-4 md:col-span-7 md:p-8">
          <figcaption className="legend text-muted">{c.figTitle}</figcaption>
          <ul className="mt-6 grid gap-6">
            {c.factors.map((f, i) => (
              <li key={f.label} data-reveal style={{ ["--rd" as string]: `${i * 70}ms` }} className="grid gap-2 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-start sm:gap-4">
                <p className="flex items-center gap-3">
                  <span className="shrink-0 bg-enamel font-display text-xl font-bold">{f.label}</span>
                  <span aria-hidden className="h-[1.5px] flex-1 bg-ink" />
                  <span aria-hidden className="h-2 w-2 shrink-0 bg-ink" />
                </p>
                <p className="bg-enamel text-muted sm:pt-0.5">{f.body}</p>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </section>
  );
}

/** FAQ: native disclosure elements, drawn as plate rows. */
export function Faq() {
  const f = treatmentsPage.faq;
  return (
    <section aria-labelledby="faq-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-4">
          <p className="legend text-muted">{f.kicker}</p>
          <h2 id="faq-title" className="mt-3 text-h2 font-bold">{f.title}</h2>
        </div>
        <div className="border-b-[1.5px] border-ink md:col-span-8">
          {f.items.map((it) => (
            <details key={it.q} className="group border-t-[1.5px] border-ink">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-[1.4rem] font-semibold leading-tight transition-colors duration-[var(--duration-fast)] ease-[var(--ease-ui)] hover:text-pulp md:text-[1.6rem] [&::-webkit-details-marker]:hidden">
                <span>{it.q}</span>
                <span aria-hidden className="relative h-4 w-4 shrink-0">
                  <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-current" />
                  <span className="absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-[var(--duration-fast)] ease-[var(--ease-ui)] group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 text-muted">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Closing route: the two doors side by side, and an open question. */
export function Close() {
  const c = treatmentsPage.close;
  return (
    <section aria-labelledby="close-title">
      <div className="container-plate py-16 md:py-24">
        <h2 id="close-title" className="text-h2 font-bold">{c.title}</h2>
        <div className="mt-8 grid gap-2.5 md:grid-cols-2 md:gap-4">
          <Door label={c.pain.label} to={c.pain.to} need="pain" doctor="aditya" source="treatments page footer, tooth hurts" pain />
          <Door label={c.rebuild.label} to={c.rebuild.to} need="crown" doctor="kavitha" source="treatments page footer, fix my teeth" />
        </div>
        <BookButton source="treatments page footer, not sure" need="unsure" doctor="either" variant="line" className="mt-3 w-fit border-transparent !px-0 text-muted hover:!bg-transparent hover:!text-ink">
          {c.unsure}
        </BookButton>
      </div>
    </section>
  );
}
