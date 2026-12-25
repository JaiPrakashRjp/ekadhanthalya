import { clinicPage } from "@/content/clinic";
import { photos } from "@/content/site";
import { Photo } from "@/components/plate";

// The walk: six real photographs in the order of a visit, Fig. 2 to Fig. 7.
// A vertical sequence on every screen; on desktop each stop takes its own size and place on the 12-column grid.

const place = [
  // entrance: tall photo, text beside it at the foot
  { photo: "md:col-span-4 md:col-start-2", text: "md:col-span-4 md:col-start-7 md:self-end", sizes: "(min-width: 768px) 30vw, 100vw" },
  // front desk: wide photo on the right, text on the left
  { photo: "md:col-span-7 md:col-start-6 md:row-start-1", text: "md:col-span-3 md:col-start-2 md:row-start-1 md:self-end", sizes: "(min-width: 768px) 56vw, 100vw" },
  // reception: smaller, inset, text above its top edge
  { photo: "md:col-span-5 md:col-start-3", text: "md:col-span-3 md:col-start-9 md:self-start md:pt-10", sizes: "(min-width: 768px) 40vw, 100vw" },
] as const;

function StopText({ title, body, line }: { title: string; body: string; line?: string }) {
  return (
    <div data-reveal className="max-w-[44ch]">
      <h3 className="text-[1.75rem] font-bold leading-tight">{title}</h3>
      <p className="mt-2 text-muted">{body}</p>
      {line && <p className="mt-3 font-display text-h3 font-semibold text-ink">&ldquo;{line}&rdquo;</p>}
    </div>
  );
}

export function Walk() {
  const w = clinicPage.walk;
  const s = w.stops;
  const fig = (i: number) => `Fig. ${i + 2}`;

  return (
    <section aria-labelledby="walk-title" className="border-b-[1.5px] border-ink">
      <div className="container-plate py-16 md:py-24">
        <div className="grid gap-4 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <p className="legend text-muted">{w.legend}</p>
            <h2 id="walk-title" className="mt-3 text-h2 font-bold">{w.title}</h2>
          </div>
          <p className="max-w-[40ch] text-lead text-muted md:col-span-4 md:col-start-9">{w.intro}</p>
        </div>

        <ol className="mt-12 grid gap-16 md:mt-20 md:gap-28">
          {/* Stops 1 to 3: arrival, each on its own row with its own size */}
          {s.slice(0, 3).map((st, i) => {
            const p = photos[st.photo];
            return (
              <li key={st.photo} className="grid gap-5 md:grid-cols-12 md:gap-8">
                <Photo {...p} fig={fig(i)} caption={st.caption} sizes={place[i].sizes} className={place[i].photo} />
                <div className={place[i].text}>
                  <StopText title={st.title} body={st.body} />
                </div>
              </li>
            );
          })}

          {/* Stop 4: the consultation room, the widest plate of the walk */}
          {(() => {
            const i = 3;
            const st = s[i];
            return (
              <li className="grid gap-5 md:grid-cols-12 md:gap-8">
                <Photo {...photos[st.photo]} fig={fig(i)} caption={st.caption} sizes="(min-width: 1440px) 1360px, 100vw" className="md:col-span-12" />
                <div className="md:col-span-7 md:col-start-6">
                  <StopText title={st.title} body={st.body} line={"line" in st ? st.line : undefined} />
                </div>
              </li>
            );
          })()}

          {/* Stops 5 and 6: the two treatment rooms, side by side at different heights */}
          <li className="grid gap-16 md:grid-cols-12 md:gap-8">
            {[4, 5].map((i) => {
              const st = s[i];
              return (
                <div key={st.photo} className={`grid content-start gap-5 ${i === 4 ? "md:col-span-7" : "md:col-span-5 md:mt-40"}`}>
                  <Photo {...photos[st.photo]} fig={fig(i)} caption={st.caption} sizes={i === 4 ? "(min-width: 768px) 56vw, 100vw" : "(min-width: 768px) 40vw, 100vw"} />
                  <StopText title={st.title} body={st.body} />
                </div>
              );
            })}
          </li>
        </ol>
      </div>
    </section>
  );
}
