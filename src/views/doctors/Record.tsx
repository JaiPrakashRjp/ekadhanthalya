import { doctorsPage } from "@/content/doctors";
import type { Doctor } from "@/content/site";
import { clinic } from "@/content/site";

/** The training record: an ordered legend list built only from site.ts. */
export function Record({ doc, pulp = false }: { doc: Doctor; pulp?: boolean }) {
  const p = doctorsPage.profile;
  const rows: { label: string; main: string; sub?: string }[] = [
    ...doc.education.map((e) => ({ label: e.degree, main: e.school, sub: e.field })),
    ...doc.clinical.map((c, i) => ({ label: p.clinicalLabels[i] ?? p.clinicalLabels[p.clinicalLabels.length - 1], main: c })),
    { label: p.nowLabel, main: `${doc.role}, ${clinic.name}`, sub: `${clinic.city} (${clinic.cityAlt})` },
  ];
  return (
    <div>
      <h3 className="text-[1.6rem] font-bold leading-tight">{p.recordTitle}</h3>
      <ol className="mt-4 border-t-[1.5px] border-ink">
        {rows.map((r, i) => (
          <li
            key={`${r.label}-${i}`}
            data-reveal
            style={{ ["--rd" as string]: `${i * 60}ms` }}
            className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-rule py-3"
          >
            <span className={`legend pt-1 ${pulp && i === rows.length - 1 ? "text-pulp" : "text-muted"}`}>{r.label}</span>
            <span>
              <span className="block">{r.main}</span>
              {r.sub && <span className="block text-sm text-muted">{r.sub}</span>}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex items-baseline gap-3">
        <span className="legend text-muted">{p.totalLabel}</span>
        <span className="font-display text-[1.6rem] font-bold leading-none">{doc.experience}</span>
        <span className="text-muted">{p.totalSuffix}</span>
      </p>
    </div>
  );
}

/** Focus areas as a ruled list with short leader marks. */
export function Focus({ doc, title, pulp = false, cols = false }: { doc: Doctor; title: string; pulp?: boolean; cols?: boolean }) {
  return (
    <div>
      <h3 className="text-[1.6rem] font-bold leading-tight">{title}</h3>
      <ul className={`mt-4 border-t-[1.5px] border-ink ${cols ? "sm:grid sm:grid-cols-2 sm:gap-x-6" : ""}`}>
        {doc.focus.map((f) => (
          <li key={f} className="flex items-center gap-3 border-b border-rule py-3">
            <span aria-hidden className={`h-[1.5px] w-5 shrink-0 ${pulp ? "bg-pulp" : "bg-ink"}`} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
