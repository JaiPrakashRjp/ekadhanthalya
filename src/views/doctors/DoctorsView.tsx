import { doctorsPage } from "@/content/doctors";
import { doctors, type DoctorId } from "@/content/site";
import { PageHeader } from "@/components/PageHeader";
import { ToothFigure } from "@/components/ToothFigure";
import { BookButton, Door } from "@/components/ui";
import { AdityaProfile, KavithaProfile } from "./Profiles";

export function DoctorsView() {
  const c = doctorsPage;
  return (
    <>
      <PageHeader plate={c.header.plate} title={c.header.title} lead={c.header.lead} image={{ src: "/photos/consultation.webp", alt: "Dr. Aditya Parik at his desk in the consultation room" }}>
        <HeaderIndex />
      </PageHeader>
      <AdityaProfile />
      <KavithaProfile />
      <Together />
      <Close />
    </>
  );
}

/** Jump index in the header panel: each doctor, where they work on the tooth, and their KDC number. */
function HeaderIndex() {
  const ix = doctorsPage.index;
  return (
    <nav aria-label={ix.label}>
      <p className="legend text-muted">{ix.label}</p>
      <ul className="mt-4 grid gap-2.5">
        {(["aditya", "kavitha"] as DoctorId[]).map((id) => {
          const doc = doctors[id];
          const row = ix.rows[id];
          const pulp = id === "aditya";
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`group grid gap-1 border-[1.5px] bg-enamel px-4 py-3 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-ui)] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4 ${
                  pulp ? "border-pulp hover:bg-pulp hover:text-enamel" : "border-ink hover:bg-ink hover:text-enamel"
                }`}
              >
                <span>
                  <span className={`legend block ${pulp ? "text-pulp" : "text-muted"} group-hover:text-enamel`}>{row.where}</span>
                  <span className="mt-1 block font-display text-[1.45rem] font-semibold leading-tight">{doc.name}</span>
                  <span className="block text-sm text-muted group-hover:text-enamel">{row.what}</span>
                </span>
                <span className="legend flex items-center gap-2 text-muted group-hover:text-enamel">
                  KDC {doc.kdc}
                  <span aria-hidden className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-ui)] group-hover:translate-y-1">↓</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** The real order when one tooth needs both doctors: figure on the left, a drawn sequence on the right. */
function Together() {
  const t = doctorsPage.together;
  return (
    <section aria-labelledby="together-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-6">
            <p className="legend text-muted">{t.plate}</p>
            <h2 id="together-title" className="mt-3 text-h2 font-bold">{t.title}</h2>
          </div>
          <p className="max-w-[48ch] text-lead text-muted md:col-span-5 md:col-start-8">{t.intro}</p>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="plate-grid relative self-start border border-rule px-3 pt-10 pb-4 md:col-span-6 md:px-4 md:pb-6">
            <p className="legend absolute top-3 left-4 text-muted">{t.figCaption}</p>
            <ToothFigure callouts={t.callouts} />
          </div>

          <ol className="relative grid gap-0 md:col-span-5 md:col-start-8">
            <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-[1.5px] bg-ink" />
            {t.steps.map((st, i) => {
              const doc = doctors[st.who];
              const pulp = st.who === "aditya";
              return (
                <li
                  key={st.title}
                  data-reveal
                  style={{ ["--rd" as string]: `${100 + i * 90}ms` }}
                  className={`relative grid grid-cols-[2.5rem_1fr] gap-3 ${i < t.steps.length - 1 ? "pb-8" : ""}`}
                >
                  <span
                    className={`legend relative z-10 flex h-6 w-6 items-center justify-center border-[1.5px] ${
                      pulp ? "border-pulp bg-enamel text-pulp" : "border-ink bg-sealed text-ink"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className={`legend ${pulp ? "text-pulp" : "text-muted"}`}>{doc.name} · {doc.specialty}</p>
                    <h3 className="mt-1 text-[1.6rem] font-bold leading-tight">{st.title}</h3>
                    <p className="mt-2 text-muted">{st.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Closing route: each door with the plain reasons that lead to it. */
function Close() {
  const k = doctorsPage.close;
  return (
    <section aria-labelledby="doctors-close-title">
      <div className="container-plate py-16 md:py-24">
        <h2 id="doctors-close-title" className="text-h2 font-bold">{k.title}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-8">
          <div className="grid content-start gap-3">
            <p className="legend text-pulp">{k.pain.hint}</p>
            <Door label={k.pain.label} to={k.pain.to} need="pain" doctor="aditya" source="doctors page footer, tooth hurts" pain />
          </div>
          <div className="grid content-start gap-3">
            <p className="legend text-muted">{k.rebuild.hint}</p>
            <Door label={k.rebuild.label} to={k.rebuild.to} need="crown" doctor="kavitha" source="doctors page footer, fix my teeth" />
          </div>
        </div>
        <BookButton source="doctors page footer, not sure" need="unsure" doctor="either" variant="line" className="mt-6 w-fit border-transparent !px-0 text-muted hover:!bg-transparent hover:!text-ink">
          {k.unsure}
        </BookButton>
      </div>
    </section>
  );
}
