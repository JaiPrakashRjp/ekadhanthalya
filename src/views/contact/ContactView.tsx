import { contactPage } from "@/content/contact";
import { clinic, doctors, photos } from "@/content/site";
import { PageHeader } from "@/components/PageHeader";
import { ButtonLink, Photo } from "@/components/plate";
import { BookButton } from "@/components/ui";
import { BookingPicker } from "@/components/booking/BookingPicker";
import { bookingMessage, telHref, waHref } from "@/lib/whatsapp";

const row =
  "group flex min-h-16 w-full items-center justify-between gap-4 border-[1.5px] px-5 py-3 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-ui)]";
const arrow =
  "transition-transform duration-[var(--duration-fast)] ease-[var(--ease-ui)] group-hover:translate-x-1";

function Route({ href, label, note, primary = false }: { href: string; label: string; note: string; primary?: boolean }) {
  const ext = href.startsWith("http");
  return (
    <a
      href={href}
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${row} ${primary ? "border-ink bg-ink text-enamel hover:border-pulp hover:bg-pulp" : "border-ink text-ink hover:bg-ink hover:text-enamel"}`}
    >
      <span className="flex flex-col">
        <span className="font-display text-[1.45rem] font-semibold leading-tight tracking-tight">{label}</span>
        <span className={`text-sm ${primary ? "text-enamel/80" : "text-muted group-hover:text-enamel/80"}`}>{note}</span>
      </span>
      <span aria-hidden className={arrow}>→</span>
    </a>
  );
}

function Book() {
  const b = contactPage.book;
  return (
    <section aria-labelledby="book-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate grid gap-12 pt-6 pb-16 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="border-[1.5px] border-ink md:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule px-4 py-2.5 md:px-6">
            <h2 id="book-title" className="sr-only">{b.title}</h2>
            <p className="legend text-ink">{b.fig}</p>
            <p className="legend hidden text-muted sm:block">{b.figNote}</p>
          </div>
          <div className="px-4 pt-5 pb-6 md:px-8 md:pt-7 md:pb-10">
            <BookingPicker idPrefix="contact" source={b.source} />
          </div>
        </div>

        <aside aria-labelledby="direct-title" className="md:col-span-4">
          <h2 id="direct-title" className="text-h3 font-bold">{b.directTitle}</h2>
          <p className="mt-3 max-w-[40ch] text-muted">{b.directBody}</p>
          <div className="mt-6 grid gap-2.5">
            <Route href={waHref(bookingMessage({ source: b.waSource }))} label={b.whatsapp.label} note={b.whatsapp.note} primary />
            <Route href={telHref} label={`${b.call.label} ${clinic.phoneDisplay}`} note={b.call.note} />
            <Route href={clinic.mapsUrl} label={b.directions.label} note={b.directions.note} />
          </div>
        </aside>
      </div>
    </section>
  );
}

function Visit() {
  const v = contactPage.visit;
  const address = clinic.address;
  const hours = clinic.hours;
  return (
    <section aria-labelledby="visit-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-6 md:col-start-7 md:row-start-1 md:flex md:flex-col md:justify-between">
          <div>
            <p className="legend text-muted">{v.plate}</p>
            <h2 id="visit-title" className="mt-3 text-h2 font-bold">{v.title}</h2>
          </div>
          <dl className="mt-10 border-t-[1.5px] border-ink">
            <div data-reveal className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="legend pt-1 text-muted">{v.addressLabel}</dt>
              <dd className="text-lead">
                {address ? (
                  <>
                    {address.lines.map((l) => <span key={l} className="block">{l}</span>)}
                    {address.landmark && <span className="block text-muted">{address.landmark}</span>}
                  </>
                ) : (
                  v.addressFallback
                )}
              </dd>
            </div>
            <div data-reveal style={{ ["--rd" as string]: "80ms" }} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="legend pt-1 text-muted">{v.hoursLabel}</dt>
              <dd className="text-lead">
                {hours ? (
                  hours.map((h) => (
                    <span key={h.days} className="flex justify-between gap-6">
                      <span>{h.days}</span>
                      <span className="tabular-nums">{h.time}</span>
                    </span>
                  ))
                ) : (
                  v.hoursFallback
                )}
              </dd>
            </div>
            <div data-reveal style={{ ["--rd" as string]: "160ms" }} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="legend pt-1 text-muted">{v.phoneLabel}</dt>
              <dd className="text-lead">
                <a href={telHref} className="tabular-nums underline decoration-rule decoration-[1.5px] underline-offset-[6px] hover:decoration-ink">
                  {clinic.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
          <ButtonLink href={clinic.mapsUrl} className="mt-8 w-fit">{v.directions}</ButtonLink>
        </div>

        <Photo
          {...photos.entrance}
          fig=""
          caption={v.photoCaption}
          sizes="(min-width: 768px) 34vw, 100vw"
          className="md:col-span-5 md:col-start-1 md:row-start-1 md:max-w-[460px]"
        />
      </div>
    </section>
  );
}

function Bring() {
  const b = contactPage.bring;
  return (
    <section aria-labelledby="bring-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-5">
          <p className="legend text-muted">{b.plate}</p>
          <h2 id="bring-title" className="mt-3 text-h2 font-bold">{b.title}</h2>
          <p className="mt-5 max-w-[40ch] text-lead text-muted">{b.body}</p>
        </div>
        <ul className="md:col-span-6 md:col-start-7 md:self-end">
          {b.items.map((it, i) => (
            <li key={it.title} data-reveal style={{ ["--rd" as string]: `${i * 80}ms` }} className="grid grid-cols-[1.5rem_1fr] gap-4 border-t-[1.5px] border-ink py-5 last:border-b-[1.5px]">
              <span aria-hidden className="mt-2.5 h-[1.5px] w-full bg-ink" />
              <div>
                <h3 className="text-[1.6rem] font-bold leading-tight">{it.title}</h3>
                <p className="mt-1.5 text-muted">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  const f = contactPage.faq;
  return (
    <section aria-labelledby="faq-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="legend text-muted">{f.plate}</p>
            <h2 id="faq-title" className="mt-3 text-h2 font-bold">{f.title}</h2>
          </div>
        </div>
        <div className="mt-10 border-t-[1.5px] border-ink md:mt-14">
          {f.items.map((it, i) => (
            <details key={it.q} className="group border-b border-rule" open={i === 0}>
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-[1.45rem] font-semibold leading-tight tracking-tight md:text-[1.75rem]">{it.q}</span>
                <span aria-hidden className="relative h-4 w-4 shrink-0">
                  <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-ink" />
                  <span className="absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-ink transition-transform duration-[var(--duration-fast)] ease-[var(--ease-ui)] group-open:scale-y-0" />
                </span>
              </summary>
              <div className="grid gap-5 pb-7 md:grid-cols-12 md:gap-8">
                <p className="max-w-[62ch] text-lead text-muted md:col-span-8">{it.a}</p>
                {it.call && (
                  <div className="md:col-span-4 md:justify-self-end">
                    <ButtonLink href={telHref} variant="line">{f.callLabel} {clinic.phoneDisplay}</ButtonLink>
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Close() {
  const c = contactPage.close;
  return (
    <section aria-labelledby="close-title" className="on-xray bg-xray text-enamel">
      <div className="container-plate grid gap-8 py-14 md:grid-cols-12 md:items-end md:py-20">
        <div className="md:col-span-7">
          <p className="legend text-sealed">{doctors.aditya.name} · {doctors.aditya.specialty}</p>
          <h2 id="close-title" className="mt-3 text-h2 font-bold">{c.title}</h2>
          <p className="mt-4 text-lead text-xray-muted">{c.body}</p>
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap md:col-span-5 md:justify-end">
          <ButtonLink href={telHref} tone="light">{c.call} {clinic.phoneDisplay}</ButtonLink>
          <BookButton tone="light" variant="line" need="pain" doctor="aditya" source={c.source}>
            {c.whatsapp}
          </BookButton>
        </div>
      </div>
    </section>
  );
}

export function ContactView() {
  const c = contactPage;
  return (
    <>
      <PageHeader plate={c.header.plate} title={c.header.title} lead={c.header.lead} image={{ src: "/photos/stock/couple-1.webp", alt: "A smiling young couple, cheek to cheek", position: "object-[center_35%]" }} />
      <Book />
      <Visit />
      <Bring />
      <Faq />
      <Close />
    </>
  );
}
