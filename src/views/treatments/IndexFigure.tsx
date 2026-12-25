import Image from "next/image";
import { treatmentsPage } from "@/content/treatments";
import { doctors, treatments } from "@/content/site";

// The two families as picture cards. Each treatment is a pill that jumps to its section below.
export function IndexFigure() {
  const c = treatmentsPage;
  const groups = (["save", "rebuild"] as const).map((family) => ({
    family,
    title: c.families[family].kicker,
    doctor: doctors[family === "save" ? "aditya" : "kavitha"],
    items: treatments.filter((t) => t.family === family),
  }));

  return (
    <nav aria-label={c.index.caption} className="container-plate pt-10 pb-6 md:pt-14">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {groups.map((g) => {
          const dark = g.family === "save";
          return (
            <div
              key={g.family}
              className={`group relative flex min-h-[460px] flex-col overflow-hidden rounded-[var(--radius-card)] p-7 md:min-h-[520px] md:p-10 ${dark ? "bg-pulp text-enamel" : "bg-gum text-ink"}`}
            >
              <span className="absolute right-0 bottom-0 h-[46%] w-[38%] overflow-hidden md:h-[62%] md:w-[44%] rounded-tl-[var(--radius-card)]">
                <Image
                  src={g.doctor.photo}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 22vw, 44vw"
                  className="object-cover object-top transition-transform duration-[1400ms] ease-[var(--ease-reveal)] group-hover:scale-105"
                />
              </span>
              <div className="relative z-10 flex items-start justify-between gap-4">
                <span className={`legend ${dark ? "text-sealed" : "text-pulp"}`}>{g.doctor.specialty}</span>
                <a
                  href={`#${g.family}`}
                  aria-label={`Go to ${g.title}`}
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-500 hover:rotate-45 ${dark ? "bg-enamel text-ink" : "bg-pulp text-enamel"}`}
                >
                  ↓
                </a>
              </div>
              <a href={`#${g.family}`} className="relative z-10 mt-6 block">
                <span className="block font-display text-[clamp(2.2rem,1.6rem+2vw,3.4rem)] leading-[1.02] font-light tracking-[-0.02em]">{g.title}</span>
                <span className={`mt-2 block text-sm ${dark ? "text-enamel/75" : "text-muted"}`}>{g.doctor.name}</span>
              </a>
              <ul className="relative z-10 mt-8 flex max-w-[66%] flex-wrap gap-2 md:max-w-[58%]">
                {g.items.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.85rem] whitespace-nowrap transition-colors md:px-4 md:text-[0.92rem] duration-300 ${
                        dark ? "bg-enamel/12 text-enamel hover:bg-enamel hover:text-ink" : "bg-card text-ink hover:bg-pulp hover:text-enamel"
                      }`}
                    >
                      {t.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
