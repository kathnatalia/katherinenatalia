import { createContext, useContext, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useScrollRoot } from "@/components/modals/ScrollRootContext";
import { readableText } from "@/lib/palette";

/**
 * Editorial case-study design system.
 *
 * One restrained, paper-and-ink language shared by every case study — warm
 * background, large type, serif-italic emphasis, hairline rules, and a single
 * per-project accent used sparingly. Motion is a soft rise-on-scroll that is
 * aware of the reader's internal scroll container (via ScrollRootContext).
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AccentContext = createContext<string>("#1b1916");
const useAccent = () => useContext(AccentContext);

/* ── motion ───────────────────────────────────────────────────────────── */

export function Rise({
  children,
  className,
  delay = 0,
  y = 24,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Animate on mount instead of on scroll-into-view (use for above-the-fold). */
  immediate?: boolean;
}) {
  const root = useScrollRoot();
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(7px)" }}
      {...(immediate
        ? { animate: shown }
        : { whileInView: shown, viewport: { once: true, amount: 0.2, root: root ?? undefined } })}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ── inline bits ──────────────────────────────────────────────────────── */

/** Inline emphasis — highlight box in the product's own accent color. */
export function Em({ children }: { children: ReactNode }) {
  const accent = useAccent();
  return (
    <span
      className="rounded-none px-[0.03em] pb-[0.01em] [-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
      style={{ backgroundColor: accent, color: readableText(accent) }}
    >
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  const accent = useAccent();
  return (
    <div className="mb-4 flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.2em] text-[#6b665c]">
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
      {children}
    </div>
  );
}

/* ── root ─────────────────────────────────────────────────────────────── */

export function CaseStudy({ accent, children }: { accent: string; children: ReactNode }) {
  return (
    <AccentContext.Provider value={accent}>
      <div className="paper-bg font-system text-[#1b1916]">{children}</div>
    </AccentContext.Provider>
  );
}

/* ── hero ─────────────────────────────────────────────────────────────── */

type Meta = { label: string; value: ReactNode; span?: boolean };

export function Hero({
  kicker,
  title,
  lead,
  logo,
  image,
  imageAlt,
  imageTint,
  meta,
  link,
  note,
}: {
  kicker?: string;
  title: ReactNode;
  lead: ReactNode;
  logo?: string;
  image?: string;
  imageAlt?: string;
  imageTint: string;
  meta: Meta[];
  link?: { href: string; label: string };
  note?: ReactNode;
}) {
  const accent = useAccent();
  return (
    <section className="px-6 pt-20 pb-14 sm:px-10 sm:pt-24">
      <div className="mx-auto max-w-3xl">
        <Rise immediate>
          {logo && (
            <div className="mb-8">
              <img src={logo} alt="" className="h-11 w-auto" />
            </div>
          )}
          {kicker && <Eyebrow>{kicker}</Eyebrow>}
          <h1 className="text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.03em]">
            {title}
          </h1>
          <p className="mt-7 max-w-xl text-[17px] leading-[1.7] text-[#56524a] sm:text-[18px]">
            {lead}
          </p>
        </Rise>

        <Rise immediate delay={0.1} className="mt-12">
          <div
            className="overflow-hidden rounded-[20px] ring-1 ring-black/10"
            style={{ background: imageTint }}
          >
            {image ? (
              <img src={image} alt={imageAlt ?? ""} className="h-auto w-full" />
            ) : (
              <div className="flex aspect-[16/9] items-center justify-center text-[12px] font-medium uppercase tracking-[0.16em] text-[#56524a]">
                Preview coming soon
              </div>
            )}
          </div>
        </Rise>

        <Rise immediate delay={0.08} className="mt-12">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6">
            {meta.map((m, i) => (
              <div key={i} className={`border-t border-black/12 pt-3 ${m.span ? "col-span-2" : ""}`}>
                <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6b665c]">
                  {m.label}
                </dt>
                <dd className="mt-1 text-[14px] leading-snug text-[#1b1916]">{m.value}</dd>
              </div>
            ))}
          </dl>

          {(link || note) && (
            <div className="mt-9 flex flex-col gap-3">
              {link && (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ background: accent, color: readableText(accent) }}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {note && <span className="text-[12px] text-[#6b665c]">{note}</span>}
            </div>
          )}
        </Rise>
      </div>
    </section>
  );
}

/* ── section ──────────────────────────────────────────────────────────── */

export function Section({
  eyebrow,
  title,
  intro,
  alt,
  children,
}: {
  eyebrow: string;
  title?: ReactNode;
  intro?: ReactNode;
  alt?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={`border-t border-black/10 px-6 py-16 sm:px-10 sm:py-20 ${alt ? "bg-[#efece4]" : ""}`}
    >
      <div className="mx-auto max-w-3xl">
        <Rise>
          <Eyebrow>{eyebrow}</Eyebrow>
          {title && (
            <h2 className="text-[clamp(1.7rem,3.6vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
              {title}
            </h2>
          )}
          {intro && (
            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.75] text-[#56524a]">{intro}</p>
          )}
        </Rise>
        {children && <Rise delay={0.08} className="mt-8">{children}</Rise>}
      </div>
    </section>
  );
}

/** A quieter framed aside — used for "What I did". */
export function Note({ label, children }: { label: string; children: ReactNode }) {
  const accent = useAccent();
  return (
    <div
      className="rounded-2xl border border-black/10 bg-white/60 p-6"
      style={{ borderLeft: `3px solid ${accent}` }}
    >
      <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6b665c]">{label}</div>
      <p className="mt-3 text-[14.5px] leading-[1.7] text-[#3c3a34]">{children}</p>
    </div>
  );
}

/* ── insights ─────────────────────────────────────────────────────────── */

export function Insight({
  n,
  title,
  children,
}: {
  n: number | string;
  title: ReactNode;
  children: ReactNode;
}) {
  const accent = useAccent();
  return (
    <div className="rounded-2xl border border-black/10 bg-white/55 p-6 sm:p-7">
      <div className="flex items-baseline gap-3">
        <span
          className="inline-flex items-center justify-center rounded-md px-2 py-0.5 text-[13px] font-semibold tabular-nums"
          style={{ backgroundColor: accent, color: readableText(accent) }}
        >
          {typeof n === "number" ? String(n).padStart(2, "0") : n}
        </span>
        <h3 className="text-[18.5px] font-semibold leading-snug tracking-tight text-[#1b1916]">
          {title}
        </h3>
      </div>
      <div className="mt-3 text-[14px] leading-[1.7] text-[#3c3a34]">{children}</div>
    </div>
  );
}

export function InsightList({ children }: { children: ReactNode }) {
  return <div className="space-y-4">{children}</div>;
}

/** Inline quote used inside insights/sections. */
export function Quote({ children }: { children: ReactNode }) {
  const accent = useAccent();
  return (
    <blockquote
      className="mt-4 pl-4 text-[16px] font-medium leading-relaxed text-[#3c3a34]"
      style={{ borderLeft: `2px solid ${accent}` }}
    >
      {children}
    </blockquote>
  );
}

/* ── data table ───────────────────────────────────────────────────────── */

export function Table({
  cols,
  head,
  rows,
}: {
  cols: string; // grid-template-columns value
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/12 bg-white/55">
      <div
        className="grid gap-3 bg-black/[0.03] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6b665c]"
        style={{ gridTemplateColumns: cols }}
      >
        {head.map((h, i) => (
          <div key={i}>{h}</div>
        ))}
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          className="grid gap-3 border-t border-black/8 px-5 py-3.5 text-[13px] text-[#3c3a34]"
          style={{ gridTemplateColumns: cols }}
        >
          {r.map((c, j) => (
            <div key={j} className={j === 0 ? "font-medium text-[#1b1916]" : ""}>
              {c}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ── stats / cards ────────────────────────────────────────────────────── */

export function StatGrid({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 | 4 }) {
  const map = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 md:grid-cols-4" };
  return <div className={`grid grid-cols-2 gap-3 ${map[cols]}`}>{children}</div>;
}

export function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-black/12 bg-white/55 p-5">
      <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6b665c]">{label}</div>
      <div className="mt-2 text-[24px] font-semibold leading-none tracking-tight text-[#1b1916]">
        {value}
      </div>
      {sub && <div className="mt-1.5 text-[12px] text-[#6b665c]">{sub}</div>}
    </div>
  );
}

export function Pills({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2">{children}</div>;
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-black/12 bg-white/60 px-3.5 py-1.5 text-[12.5px] font-medium text-[#3c3a34]">
      {children}
    </span>
  );
}

/** Status row item — coloured dot + label. */
export function StatusCards({ items }: { items: { label: string; state: string; live?: boolean }[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((it) => (
        <div key={it.label} className="rounded-2xl border border-black/12 bg-white/55 p-5">
          <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6b665c]">
            {it.label}
          </div>
          <div className="mt-2 flex items-center gap-2 text-[15px] font-semibold text-[#1b1916]">
            <span
              className={`inline-block h-2 w-2 rounded-full ${it.live ? "bg-emerald-500" : "bg-amber-500"}`}
            />
            {it.state}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── callout ──────────────────────────────────────────────────────────── */

export function Callout({ label, children }: { label: string; children: ReactNode }) {
  const accent = useAccent();
  return (
    <div className="mt-8 rounded-2xl bg-[#1b1916] p-7 text-[#f6f4ef]">
      <div className="text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: accent }}>
        {label}
      </div>
      <p className="mt-3 text-[15px] leading-[1.7] text-[#e8e5dd]">{children}</p>
    </div>
  );
}

/* ── reflection / closing ─────────────────────────────────────────────── */

export function Reflection({ different, learned }: { different: ReactNode; learned: ReactNode }) {
  return (
    <section className="bg-[#1b1916] px-6 py-20 text-[#f6f4ef] sm:px-10">
      <div className="mx-auto max-w-3xl">
        <Rise>
          <div className="mb-4 flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.2em] text-[#cbc5b8]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#cbc5b8]" />
            Reflection
          </div>
          <h2 className="text-[clamp(1.8rem,4vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
            What I'd do differently — and what I <Em>learned.</Em>
          </h2>
        </Rise>

        <Rise delay={0.1} className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-6">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#cbc5b8]">
              What I'd do differently
            </div>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#f2f0ea]">{different}</p>
          </div>
          <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-6">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#cbc5b8]">
              What I learned
            </div>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#f2f0ea]">{learned}</p>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/**
 * Strong inline emphasis for the few phrases that carry the punchline. Inherits
 * the surrounding text color (via currentColor) so it stays readable on both the
 * light sections and the dark Reflection cards — emphasis comes from weight.
 */
export function Strong({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-current">{children}</span>;
}
