import { ParallaxImage } from "./motion";

/** The header every inner page reuses: a rounded photo hero with the title over it, then an optional panel. */
export function PageHeader({
  plate, title, lead, image, children,
}: {
  plate: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  image?: { src: string; alt: string; position?: string };
  children?: React.ReactNode;
}) {
  return (
    <section>
      {image ? (
        <div className="px-3 pt-2 md:px-5">
          <div className="relative isolate flex min-h-[62svh] items-end overflow-hidden rounded-[var(--radius-card)] bg-xray md:min-h-[70svh]">
            <div className="absolute inset-0 -z-10"><ParallaxImage src={image.src} alt={image.alt} eager className="h-full w-full" imgClassName={image.position ?? "object-center"} strength={8} /></div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-xray/90 via-xray/45 to-xray/10" />
            <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-xray/75 via-xray/25 to-transparent md:block" />
            <div className="w-full p-6 pb-10 md:p-14 lg:p-20">
              <p className="legend inline-flex items-center gap-2 text-sealed"><span className="h-1.5 w-1.5 rounded-full bg-sealed" />{plate}</p>
              <h1 className="mt-5 max-w-[16ch] text-h1 leading-[0.98] font-light tracking-[-0.035em] text-enamel">{title}</h1>
              <div className="mt-6 max-w-[56ch] text-lead text-enamel/85">{lead}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="container-plate pt-14 pb-6 md:pt-24">
          <p className="legend inline-flex items-center gap-2 text-sealed-deep"><span className="h-1.5 w-1.5 rounded-full bg-pulp" />{plate}</p>
          <h1 className="mt-5 max-w-[18ch] text-h1 leading-[0.98] font-light tracking-[-0.035em] text-ink">{title}</h1>
          <div className="mt-6 max-w-[60ch] text-lead text-muted">{lead}</div>
        </div>
      )}
      {children && (
        <div className="container-plate pt-10 pb-4 md:pt-14">
          <div className="plate-grid rounded-[var(--radius-card)] p-5 md:p-10">{children}</div>
        </div>
      )}
    </section>
  );
}
