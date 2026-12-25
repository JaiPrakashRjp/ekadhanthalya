import Image from "next/image";
import Link from "next/link";

export type Tone = "ink" | "pulp" | "light";

export const fill: Record<Tone, string> = {
  ink: "bg-pulp text-enamel border-pulp hover:bg-pulp-deep hover:border-pulp-deep",
  pulp: "bg-pulp text-enamel border-pulp hover:bg-pulp-deep hover:border-pulp-deep",
  light: "bg-enamel text-ink border-enamel hover:bg-sealed hover:border-sealed",
};
export const line: Record<Tone, string> = {
  ink: "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-enamel",
  pulp: "border-pulp/40 text-pulp hover:border-pulp hover:bg-pulp hover:text-enamel",
  light: "border-enamel/70 text-enamel hover:bg-enamel hover:text-xray",
};

export const base =
  "group inline-flex min-h-[52px] items-center justify-between gap-4 rounded-full border px-7 font-display text-[1.02rem] font-normal tracking-[0.01em] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-ui)] active:translate-y-px disabled:pointer-events-none disabled:opacity-40";

export function Arrow() {
  return (
    <span aria-hidden className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-ui)] group-hover:translate-x-1">
      →
    </span>
  );
}

/** Link styled as a drawn button. `variant="fill"` for the one main action in a block. */
export function ButtonLink({
  href, children, tone = "ink", variant = "fill", external, className = "",
}: { href: string; children: React.ReactNode; tone?: Tone; variant?: "fill" | "line"; external?: boolean; className?: string }) {
  const cls = `${base} ${variant === "fill" ? fill[tone] : line[tone]} ${className}`;
  if (external || href.startsWith("http") || href.startsWith("tel:"))
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
        <Arrow />
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
      <Arrow />
    </Link>
  );
}

/** Mono kicker above a heading: plate and figure numbers only. */
export function Kicker({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "pulp" | "xray" }) {
  const c = tone === "pulp" ? "text-pulp" : tone === "xray" ? "text-xray-muted" : "text-muted";
  return <p className={`legend ${c}`}>{children}</p>;
}

/** A photograph with a slow reveal and an optional caption. `fig` is accepted for older callers and not shown. */
export function Photo({
  src, alt, fig, caption, w, h, sizes = "100vw", eager = false, className = "", imgClassName = "",
}: { src: string; alt: string; fig?: string; caption?: string; w: number; h: number; sizes?: string; eager?: boolean; className?: string; imgClassName?: string }) {
  void fig;
  return (
    <figure data-reveal="photo" className={className}>
      <div className="photo-inner relative overflow-hidden rounded-[var(--radius-card-sm)] bg-dentin" style={{ aspectRatio: `${w} / ${h}` }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className={`object-cover ${imgClassName}`}
        />
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
