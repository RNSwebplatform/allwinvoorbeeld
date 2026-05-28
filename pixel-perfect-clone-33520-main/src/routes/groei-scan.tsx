import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Sparkles, Search, MousePointerClick, BarChart3, Globe, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/groei-scan")({
  head: () => ({
    meta: [
      { title: "Gratis Groei Scan — Allwin Advertising" },
      { name: "description", content: "Vraag een gratis groei scan aan. Wij analyseren je website, SEO, ads en conversie en leveren concrete groeikansen op." },
      { property: "og:title", content: "Gratis Groei Scan — Allwin Advertising" },
      { property: "og:description", content: "Een gratis, vrijblijvende performance audit voor jouw digitale groei." },
    ],
  }),
  component: Page,
});

const checks = [
  { icon: Globe, title: "Website analyse", desc: "Snelheid, UX, vertrouwen en conversie-elementen." },
  { icon: MousePointerClick, title: "Conversie analyse", desc: "Friction-punten in je funnel en concrete CRO-kansen." },
  { icon: Search, title: "SEO kansen", desc: "Quick wins op techniek, content en autoriteit." },
  { icon: Sparkles, title: "Ads performance", desc: "Analyse van je Google en Meta accounts en biedstrategie." },
  { icon: BarChart3, title: "Tracking check", desc: "Klopt je data eigenlijk wel? Wij checken het volledig." },
  { icon: CheckCircle2, title: "Lead generation", desc: "Concrete kansen om meer kwalitatieve leads te genereren." },
];

function Page() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
        <div className="absolute right-0 top-20 size-[520px] rounded-full bg-[var(--brand-blue)]/5 -z-0" />
        <div className="mx-auto max-w-7xl px-6 py-20 grid lg:grid-cols-2 gap-14 items-start relative">
          <div>
            <span className="inline-block rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] text-[11px] font-bold tracking-[0.2em] px-4 py-1.5 uppercase">
              Gratis groei scan
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl font-extrabold leading-[1.05] text-[var(--navy)]">
              Ontdek waar jouw <span className="text-[var(--brand-blue)]">grootste groeikansen</span> liggen
            </h1>
            <p className="mt-6 max-w-lg text-base text-slate-500 leading-relaxed">
              Onze specialisten analyseren je website, SEO, advertenties en conversies. Binnen 5 werkdagen
              krijg je een helder rapport met concrete kansen — zonder verplichtingen.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {checks.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3 rounded-xl bg-white ring-1 ring-slate-100 p-4">
                  <div className="size-9 rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] flex items-center justify-center shrink-0">
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[var(--navy)]">{title}</div>
                    <div className="text-xs text-slate-500">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white ring-1 ring-slate-100 shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-8 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold text-[var(--navy)]">Vraag je gratis groei scan aan</h2>
            <p className="text-sm text-slate-500 mt-1">100% vrijblijvend — binnen 5 werkdagen in je inbox.</p>
            {sent ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 text-emerald-800 p-6 text-sm">
                Bedankt! We nemen binnen 1 werkdag contact op om je groei scan op te starten.
              </div>
            ) : (
              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              >
                <Field label="Naam" name="name" required />
                <Field label="Bedrijfsnaam" name="company" required />
                <Field label="Website" name="website" type="url" placeholder="https://" required />
                <Field label="E-mail" name="email" type="email" required />
                <Field label="Telefoon" name="phone" type="tel" />
                <div>
                  <label className="text-xs font-semibold text-[var(--navy)]">Wat is je grootste groei-uitdaging?</label>
                  <textarea name="message" rows={4} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/30 focus:border-[var(--brand-blue)]" />
                </div>
                <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-strong)] text-white font-semibold px-6 py-3.5">
                  Vraag groei scan aan <ArrowRight className="size-4" />
                </button>
                <p className="text-[11px] text-slate-400 text-center">We bellen of mailen je binnen 1 werkdag.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-semibold text-[var(--navy)]">{label}{required && <span className="text-[var(--brand-blue)]"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/30 focus:border-[var(--brand-blue)]" />
    </div>
  );
}
