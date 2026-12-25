import { doctorsPage } from "@/content/doctors";
import { doctors } from "@/content/site";
import { Photo } from "@/components/plate";
import { BookButton } from "@/components/ui";
import { Focus, Record } from "./Record";

/** Dr. Aditya: portrait held on the left, the record running beside it, the course as a closing strip. */
export function AdityaProfile() {
  const doc = doctors.aditya;
  const c = doctorsPage.aditya;
  const p = doctorsPage.profile;
  const award = doc.award;
  return (
    <section id="aditya" aria-labelledby="aditya-title" className="scroll-mt-20 border-b-[1.5px] border-ink">
      <div className="container-plate py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-24">
              <Photo
                src={doc.photo}
                alt={doc.photoAlt}
                fig=""
                caption={c.portraitCaption}
                w={4}
                h={5}
                eager
                sizes="(min-width: 768px) 38vw, 92vw"
                imgClassName="object-top"
              />
            </div>
          </div>

          <div className="grid content-start gap-12 md:col-span-6 md:col-start-7">
            <header>
              <p className="legend text-pulp">{doc.specialtyPlain}</p>
              <h2 id="aditya-title" className="mt-3 text-h2 font-bold">{doc.name}</h2>
              <span aria-hidden data-reveal="rule" className="mt-5 block h-[1.5px] w-full bg-pulp" />
              <p className="legend mt-3 text-ink">{doc.degrees} · {doc.specialty} · KDC {doc.kdc}</p>
              <p className="legend mt-1 text-muted">{doc.role}</p>
              <div className="mt-6 grid max-w-[62ch] gap-4">
                {c.bio.map((b, i) => (
                  <p key={i} className={i === 0 ? "text-lead" : ""}>{b}</p>
                ))}
              </div>
            </header>

            <Record doc={doc} pulp />
            <Focus doc={doc} title={p.focusTitle} pulp />

            {award && (
              <figure data-reveal className="border-[1.5px] border-pulp bg-dentin">
                <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-pulp px-5 py-2.5">
                  <span className="legend text-pulp">{c.citation.label}</span>
                  <span className="legend text-muted">{award.date}</span>
                </div>
                <div className="px-5 py-6">
                  <blockquote className="font-display text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
                    <p>&ldquo;{award.title}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-4 grid gap-1">
                    <span>{award.event}, {award.date}</span>
                    <span className="text-sm text-muted">{c.citation.recipient}</span>
                  </figcaption>
                </div>
              </figure>
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t-[1.5px] border-ink pt-10 md:mt-20 md:grid-cols-12 md:items-end">
          <Photo
            src={doc.course.photo}
            alt={doc.course.photoAlt}
            fig=""
            caption={c.courseCaption}
            w={1}
            h={1}
            sizes="(min-width: 768px) 30vw, 92vw"
            className="md:col-span-4"
          />
          <div data-reveal className="md:col-span-4 md:col-start-5">
            <p className="legend text-muted">{p.courseLabel}</p>
            <h3 className="mt-2 text-h3 font-bold">{doc.course.title}</h3>
            <p className="mt-3">{c.courseWith} {doc.course.by}.</p>
            {doc.course.detail && <p className="text-muted">{doc.course.detail}.</p>}
          </div>
          <div className="grid gap-2.5 md:col-span-3 md:col-start-10">
            <BookButton need="pain" doctor="aditya" source="doctors page, Dr. Aditya profile" tone="pulp">
              {c.book}
            </BookButton>
            <BookButton need="rct" doctor="aditya" source="doctors page, Dr. Aditya root canal" tone="pulp" variant="line">
              {c.bookAlt}
            </BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Dr. Kavitha: the name runs across the plate first, then the text, then her two photographs stacked. */
export function KavithaProfile() {
  const doc = doctors.kavitha;
  const c = doctorsPage.kavitha;
  const p = doctorsPage.profile;
  return (
    <section id="kavitha" aria-labelledby="kavitha-title" className="scroll-mt-20 border-b-[1.5px] border-ink">
      <div className="container-plate py-16 md:py-24">
        <header className="grid gap-4 border-b-[1.5px] border-ink pb-6 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <p className="legend text-muted">{doc.specialtyPlain}</p>
            <h2 id="kavitha-title" className="mt-3 text-h2 font-bold">{doc.name}</h2>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="legend text-ink">{doc.degrees} · {doc.specialty} · KDC {doc.kdc}</p>
            <p className="legend mt-1 text-muted">{doc.role}</p>
          </div>
        </header>

        <div className="mt-10 grid gap-12 md:mt-14 md:grid-cols-12 md:gap-8">
          <div className="grid content-start gap-10 md:order-2 md:col-span-4 md:col-start-9">
            <Photo
              src={doc.photo}
              alt={doc.photoAlt}
              fig=""
              caption={c.portraitCaption}
              w={4}
              h={5}
              sizes="(min-width: 768px) 30vw, 92vw"
              imgClassName="object-top"
            />
            <div className="hidden gap-5 md:grid">
              <CourseBlock />
            </div>
          </div>

          <div className="grid content-start gap-12 md:order-1 md:col-span-7">
            <div className="grid max-w-[62ch] gap-4">
              {c.bio.map((b, i) => (
                <p key={i} className={i === 0 ? "text-lead" : ""}>{b}</p>
              ))}
            </div>
            <Focus doc={doc} title={p.focusTitleHer} cols />
            <Record doc={doc} />
            <div className="grid gap-5 md:hidden">
              <CourseBlock />
            </div>
            <div className="flex flex-wrap gap-2.5">
              <BookButton need="crown" doctor="kavitha" source="doctors page, Dr. Kavitha profile">
                {c.book}
              </BookButton>
              <BookButton need="implant" doctor="kavitha" source="doctors page, Dr. Kavitha implant" variant="line">
                {c.bookAlt}
              </BookButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Dr. Kavitha's course: certificate photograph with its title, under her portrait on desktop. */
function CourseBlock() {
  const doc = doctors.kavitha;
  const c = doctorsPage.kavitha;
  const p = doctorsPage.profile;
  return (
    <>
      <Photo
        src={doc.course.photo}
        alt={doc.course.photoAlt}
        fig=""
        caption={c.courseCaption}
        w={9}
        h={10}
        sizes="(min-width: 768px) 30vw, 92vw"
      />
      <div data-reveal>
        <p className="legend text-muted">{p.courseLabel}</p>
        <h3 className="mt-2 text-[1.6rem] font-bold leading-tight">{doc.course.title}</h3>
        <p className="mt-2">{c.courseWith} {doc.course.by}.</p>
      </div>
    </>
  );
}
