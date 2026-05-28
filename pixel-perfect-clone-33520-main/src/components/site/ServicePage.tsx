import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, X, TrendingUp, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { CTASection } from "./CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type Feature = { icon: LucideIcon; title: string; desc: string };
export type KPI = { value: string; label: string; sub?: string };
export type FAQ = { q: string; a: string };
export type Benefit = { icon?: LucideIcon; title: string; desc?: string };

export function ServicePage({
  eyebrow,
  title,
  description,
  bullets,
  problem,
  features,
  featuresEyebrow = "Wat we leveren",
  featuresTitle = "Een complete aanpak die werkt",
  benefits,
  benefitsTitle = "De voordelen voor jouw bedrijf",
  process,
  results,
  resultsTitle = "Resultaten waar we op sturen",
  audience,
  audienceTitle = "Voor wie werken we",
  faq,
  primaryCta = { to: "/contact", label: "Gratis adviesgesprek" },
  ctaTitle,
  ctaSubtitle,
  visual,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  bullets?: string[];
  problem?: { title?: string; intro?: string; items: string[] };
  features: Feature[];
  featuresEyebrow?: string;
  featuresTitle?: string;
  benefits?: Benefit[];
  benefitsTitle?: string;
  process?: { step: string; title: string; desc: string }[];
  results?: KPI[];
  resultsTitle?: string;
  audience?: { title?: string; items: { title: string; desc: string }[] };
  audienceTitle?: string;
  faq?: FAQ[];
  primaryCta?: { to: string; label: string };
  ctaTitle?: string;
  ctaSubtitle?: string;
  visual?: ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        bullets={bullets}
        primaryCta={primaryCta}
        secondaryCta={{ to: "/cases", label: "Bekijk cases" }}
        visual={visual}
      />

      {problem && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Het probleem</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">
                {problem.title ?? "Herken je dit?"}
              </h2>
              {problem.intro && <p className="mt-4 text-slate-500 leading-relaxed max-w-lg">{problem.intro}</p>}
            </div>
            <ul className="space-y-3">
              {problem.items.map((it) => (
                <li key={it} className="flex items-start gap-3 rounded-2xl bg-white ring-1 ring-slate-100 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                  <span className="size-7 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                    <X className="size-4" />
                  </span>
                  <span className="text-sm text-slate-700 leading-relaxed pt-1">{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">{featuresEyebrow}</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">{featuresTitle}</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-white ring-1 ring-slate-100 shadow-[0_4px_20px_rgba(15,23,42,0.04)] p-6 hover:-translate-y-1 transition-transform">
                <div className="size-12 rounded-full bg-[var(--brand-blue)] text-white flex items-center justify-center">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[var(--navy)]">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {benefits && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Voordelen</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">{benefitsTitle}</h2>
            </div>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.title} className="rounded-2xl bg-white ring-1 ring-slate-100 p-6">
                    <div className="size-10 rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] flex items-center justify-center">
                      {Icon ? <Icon className="size-5" /> : <Check className="size-5" />}
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[var(--navy)]">{b.title}</h3>
                    {b.desc && <p className="mt-2 text-sm text-slate-500 leading-relaxed">{b.desc}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {process && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Onze aanpak</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Zo werken we samen aan groei</h2>
            </div>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {process.map((p) => (
                <div key={p.step} className="rounded-2xl bg-white ring-1 ring-slate-100 p-6">
                  <div className="text-3xl font-extrabold text-[var(--brand-blue)]">{p.step}</div>
                  <h3 className="mt-3 text-base font-bold text-[var(--navy)]">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {results && (
        <section className="bg-[var(--navy)] py-20 text-white relative overflow-hidden">
          <div className="absolute -right-24 -top-24 size-80 rounded-full bg-[var(--brand-blue)]/20 blur-3xl" />
          <div className="mx-auto max-w-7xl px-6 relative">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">KPI's</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">{resultsTitle}</h2>
            </div>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {results.map((k) => (
                <div key={k.label} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 backdrop-blur">
                  <TrendingUp className="size-5 text-[var(--brand-blue)]" />
                  <div className="mt-3 text-4xl font-extrabold tracking-tight">{k.value}</div>
                  <div className="mt-2 text-sm font-semibold text-white">{k.label}</div>
                  {k.sub && <div className="mt-1 text-xs text-slate-300">{k.sub}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {audience && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Voor wie</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">{audience.title ?? audienceTitle}</h2>
            </div>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {audience.items.map((a) => (
                <div key={a.title} className="rounded-2xl ring-1 ring-slate-100 p-6 bg-gradient-to-br from-white to-slate-50">
                  <div className="size-10 rounded-full bg-[var(--brand-blue)] text-white flex items-center justify-center">
                    <Check className="size-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[var(--navy)]">{a.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {faq && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Veelgestelde vragen</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Antwoorden op je vragen</h2>
            </div>
            <Accordion type="single" collapsible className="mt-10 space-y-3">
              {faq.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="rounded-2xl bg-white ring-1 ring-slate-100 px-5 border-0"
                >
                  <AccordionTrigger className="text-left text-[var(--navy)] font-semibold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-slate-600 leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      <CTASection
        title={ctaTitle ?? "Klaar voor de volgende groeistap?"}
        subtitle={ctaSubtitle ?? "Plan een vrijblijvend gesprek met een specialist. Binnen 30 minuten weet je waar je staat en wat de grootste kansen zijn."}
        primary={primaryCta}
        secondary={{ to: "/groei-scan", label: "Vraag gratis groei scan aan" }}
      />
    </>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm text-slate-700">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2">
          <Check className="size-4 mt-0.5 text-[var(--brand-blue)] shrink-0" />{i}
        </li>
      ))}
    </ul>
  );
}

export function MoreLink({ to, label = "Meer informatie" }: { to: string; label?: string }) {
  return (
    <Link to={to} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-blue)] hover:gap-2 transition-all">
      {label} <ArrowRight className="size-3" />
    </Link>
  );
}
