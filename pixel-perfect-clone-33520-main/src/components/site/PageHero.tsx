import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  bullets,
  primaryCta = { to: "/contact", label: "Gratis adviesgesprek" },
  secondaryCta,
  visual,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  bullets?: string[];
  primaryCta?: { to: string; label: string };
  secondaryCta?: { to: string; label: string };
  visual?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="pointer-events-none absolute right-0 top-20 size-[520px] rounded-full bg-[var(--brand-blue)]/12 blur-3xl -z-0" />
      <div className="pointer-events-none absolute -left-24 top-40 size-[380px] rounded-full bg-indigo-500/10 blur-3xl -z-0" />

      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-14 items-center relative">
        <div>
          <span className="inline-block rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] text-[11px] font-bold tracking-[0.2em] px-4 py-1.5 uppercase">
            {eyebrow}
          </span>
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-[var(--navy)]">
            {title}
          </h1>
          <p className="mt-6 max-w-lg text-base text-slate-500 leading-relaxed">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={primaryCta.to} className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-strong)] text-white font-semibold px-6 py-3.5 shadow-sm">
              {primaryCta.label} <ArrowRight className="size-4" />
            </Link>
            {secondaryCta && (
              <Link to={secondaryCta.to} className="inline-flex items-center gap-2 rounded-full bg-white border border-[var(--brand-blue)]/30 text-[var(--brand-blue)] font-semibold px-6 py-3.5 hover:bg-[var(--brand-blue)]/5">
                {secondaryCta.label}
              </Link>
            )}
          </div>
          {bullets && (
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600">
              {bullets.map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-[var(--brand-blue)]" />{t}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="relative">{visual}</div>
      </div>
    </section>
  );
}

export function HeroVisualCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white shadow-[var(--shadow-card)] ring-1 ring-slate-200/70 p-5 ${className}`}>
      {children}
    </div>
  );
}
