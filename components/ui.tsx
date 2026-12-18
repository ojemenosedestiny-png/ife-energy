import Link from "next/link";
import { RayDivider, Reveal } from "./Motion";

export function Label({ children, light = false, className = "" }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`text-[13px] font-bold uppercase tracking-[0.12em] ${light ? "text-leaf" : "text-leaf-deep"} ${className}`}>{children}</p>
  );
}

/** Centred section title with the green + blue accent bar. */
export function Title({
  children,
  sub,
  light = false,
  align = "center",
  eyebrow,
}: {
  children: React.ReactNode;
  sub?: React.ReactNode;
  light?: boolean;
  align?: "center" | "left";
  eyebrow?: string;
}) {
  const c = align === "center";
  return (
    <Reveal className={c ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <Label light={light} className="mb-3">{eyebrow}</Label>}
      <h2 className={`text-[30px] font-bold leading-[1.08] md:text-[42px] ${light ? "text-white" : "text-ink"}`}>{children}</h2>
      <span aria-hidden className={`mt-4 flex w-max gap-1.5 ${c ? "mx-auto" : ""}`}>
        <span className="h-[3px] w-10 rounded-full bg-leaf" />
        <span className="h-[3px] w-3 rounded-full bg-sky" />
      </span>
      {sub && <p className={`mt-5 text-[17px] font-medium leading-relaxed ${light ? "text-white/75" : "text-muted"}`}>{sub}</p>}
    </Reveal>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-2 text-[13.5px] font-semibold ${light ? "text-white/55" : "text-muted"}`}>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {c.href ? (
              <Link href={c.href} className={light ? "hover:text-white" : "hover:text-ink"}>{c.label}</Link>
            ) : (
              <span aria-current="page" className={light ? "text-white/90" : "text-ink"}>{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Premium page header used across inner pages: deep navy, fine grid texture,
 * sun and leaf glows, a shimmer line along the bottom.
 */
export function PageHero({
  eyebrow,
  title,
  sub,
  crumbs,
  children,
  aside,
  compact = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 80% at 75% 20%, black, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 80% at 75% 20%, black, transparent 75%)",
        }}
      />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.30),transparent_62%)]" />
      <div aria-hidden className="absolute -bottom-56 -left-40 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(92_184_46/0.20),transparent_62%)]" />

      <div
        className={`container-x grid items-center gap-12 ${compact ? "py-14 md:py-16" : "py-16 md:py-24"} ${aside ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-16" : ""}`}
      >
        <Reveal>
          {crumbs && <Breadcrumbs items={crumbs} light />}
          {eyebrow && <Label light className={crumbs ? "mt-8" : ""}>{eyebrow}</Label>}
          <h1
            className={`mt-4 max-w-4xl font-bold leading-[0.98] ${compact ? "text-[40px] md:text-[56px]" : "text-[44px] sm:text-[56px] lg:text-[72px]"}`}
          >
            {title}
          </h1>
          {sub && <p className="mt-6 max-w-2xl text-[17px] font-medium leading-relaxed text-white/75 md:text-lg">{sub}</p>}
          {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </Reveal>
        {aside && <Reveal delay={0.1}>{aside}</Reveal>}
      </div>
      <RayDivider className="!bg-white/10" />
    </section>
  );
}

/** Dashed placeholder frame for photos the team still needs to supply. */
export function PhotoPlaceholder({ label, sub, className = "", dark = false }: { label: string; sub?: string; className?: string; dark?: boolean }) {
  return (
    <div
      className={`grid place-items-center rounded-[20px] border-2 border-dashed p-8 text-center ${dark ? "border-white/15 bg-white/[0.04] text-white" : "border-line bg-warm text-ink"} ${className}`}
    >
      <div>
        <p className="font-display text-lg font-semibold">{label}</p>
        {sub && <p className={`mt-1 text-sm font-medium ${dark ? "text-white/55" : "text-muted"}`}>{sub}</p>}
      </div>
    </div>
  );
}

/** Closing call-to-action band used at the bottom of inner pages. */
export function CtaBand({ title, sub, children }: { title: React.ReactNode; sub?: string; children: React.ReactNode }) {
  return (
    <section className="container-x py-20 md:py-24">
      <Reveal className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 text-white md:px-14 md:py-16">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.45),transparent_65%)]" />
        <div aria-hidden className="absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(92_184_46/0.35),transparent_65%)]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[30px] font-bold leading-[1.05] md:text-[44px]">{title}</h2>
            {sub && <p className="mt-3 text-[17px] font-medium leading-relaxed text-white/70">{sub}</p>}
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">{children}</div>
        </div>
      </Reveal>
    </section>
  );
}
