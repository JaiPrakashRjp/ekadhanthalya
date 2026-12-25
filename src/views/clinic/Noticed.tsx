import Link from "next/link";
import { clinicPage } from "@/content/clinic";
import { reviews } from "@/content/site";

// Only the words patients wrote about the place, cut from the five verbatim reviews in site.ts.
// The build fails if an excerpt is not found word for word in the named review.
function excerpt(name: string, phrase: string) {
  const r = reviews.find((x) => x.name === name);
  const at = r ? r.text.indexOf(phrase) : -1;
  if (!r || at < 0) throw new Error(`clinic page: "${phrase}" is not in the review by ${name}`);
  const before = r.text.slice(0, at).trimEnd();
  const lead = at > 0 && !/[.!?]$/.test(before) ? "…" : "";
  const tail = /[.!?]$/.test(phrase) ? "" : "…";
  return { review: r, text: `${lead}${phrase}${tail}` };
}

const size = [
  "text-h3 md:text-[2.6rem] md:leading-[1.05]",
  "text-h3 md:text-[2.6rem] md:leading-[1.05]",
  "text-lead md:text-[1.6rem] md:leading-snug",
  "text-lead md:text-[1.6rem] md:leading-snug",
  "text-lead md:text-[1.6rem] md:leading-snug",
];
const indent = ["", "md:ml-[16%]", "", "md:ml-[8%]", "md:ml-[24%]"];

export function Noticed() {
  const n = clinicPage.noticed;
  return (
    <section aria-labelledby="noticed-title" className="on-xray border-b-[1.5px] border-ink bg-xray text-enamel">
      <div className="container-plate grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-4">
          <p className="legend text-sealed">{n.legend}</p>
          <h2 id="noticed-title" className="mt-3 text-h2 font-bold">{n.title}</h2>
          <p className="mt-5 max-w-[40ch] text-lead text-xray-muted">{n.intro}</p>
          <Link href="/#reviews-title" className="mt-8 inline-flex min-h-12 items-center gap-2 font-display text-lg font-semibold text-enamel underline decoration-xray-muted decoration-[1.5px] underline-offset-[6px] hover:decoration-sealed">
            {n.more} <span aria-hidden>→</span>
          </Link>
        </div>
        <ul className="grid content-start gap-10 md:col-span-8 md:gap-12">
          {n.excerpts.map((e, i) => {
            const { review, text } = excerpt(e.name, e.phrase);
            return (
              <li key={e.phrase} data-reveal style={{ ["--rd" as string]: `${i * 80}ms` }} className={indent[i]}>
                <figure>
                  <blockquote className={`font-display font-semibold tracking-[-0.01em] ${size[i]}`}>
                    <p>&ldquo;{text}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-3 flex items-center gap-3">
                    <span aria-hidden className="h-[1.5px] w-8 bg-sealed" />
                    <span className="text-enamel">{review.name}</span>
                    <span className="legend text-xray-muted">{review.meta}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
