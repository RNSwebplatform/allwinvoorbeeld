import { createFileRoute } from "@tanstack/react-router";
import { Smartphone, Monitor, Zap, ShieldCheck, Search, MousePointerClick, X, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MockupFrame } from "@/components/site/MockupFrame";
import { CTASection } from "@/components/site/CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/diensten/webdesign")({
  head: () => ({
    meta: [
      { title: "Webdesign | Snelle websites die converteren — Allwin" },
      { name: "description", content: "Premium websites die snel laden, mobiel perfect zijn en bezoekers omzetten in klanten. Conversie-gericht webdesign vanaf strategie tot launch." },
      { property: "og:title", content: "Webdesign — Allwin Advertising" },
      { property: "og:description", content: "Snelle, mobiele en conversie-gerichte websites die meetbaar leads opleveren." },
    ],
  }),
  component: Page,
});

function DeviceMockup() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[var(--brand-blue)]/10 blur-3xl opacity-60" aria-hidden />
      <div className="pointer-events-none absolute -top-8 -right-8 -z-10 size-40 rounded-full bg-indigo-500/15 blur-3xl" aria-hidden />
      <div className="rounded-3xl bg-slate-900 ring-1 ring-slate-100 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.25)] overflow-hidden">
        <div className="bg-slate-800 px-4 py-2 flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-red-400" />
          <span className="size-2 rounded-full bg-amber-400" />
          <span className="size-2 rounded-full bg-emerald-400" />
        </div>
        <div className="bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="font-extrabold text-[var(--navy)] text-sm">BRAND.</div>
            <div className="flex gap-3 text-[10px] text-slate-600">{["Home","Diensten","Cases","Contact"].map(t=><span key={t}>{t}</span>)}</div>
            <div className="rounded-full bg-[var(--brand-blue)] text-white text-[10px] font-bold px-3 py-1.5">CTA</div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 items-center">
            <div>
              <div className="h-2.5 rounded bg-[var(--navy)] w-5/6" />
              <div className="mt-1.5 h-2.5 rounded bg-[var(--navy)] w-3/4" />
              <div className="mt-1.5 h-2.5 rounded bg-[var(--brand-blue)] w-1/2" />
              <div className="mt-3 space-y-1">
                <div className="h-1.5 rounded bg-slate-200 w-full" />
                <div className="h-1.5 rounded bg-slate-200 w-5/6" />
              </div>
              <div className="mt-3 inline-block rounded-full bg-[var(--brand-blue)] text-white text-[10px] font-bold px-3 py-1.5">CTA</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-[var(--brand-blue)]/15 to-indigo-500/15 aspect-[4/3] flex items-center justify-center">
              <div className="grid grid-cols-2 gap-1.5 p-2 w-full h-full">
                {[1,2,3,4].map(i=><div key={i} className="rounded bg-white/70" />)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 w-32 rounded-[28px] bg-slate-900 ring-4 ring-slate-100 shadow-2xl p-2">
        <div className="rounded-[20px] bg-white p-2 aspect-[9/16]">
          <div className="h-1 rounded bg-slate-300 w-8 mx-auto" />
          <div className="mt-3 space-y-1">
            <div className="h-1.5 rounded bg-[var(--navy)] w-3/4" />
            <div className="h-1.5 rounded bg-[var(--navy)] w-2/3" />
            <div className="h-1.5 rounded bg-[var(--brand-blue)] w-1/2" />
          </div>
          <div className="mt-2 h-12 rounded bg-gradient-to-br from-[var(--brand-blue)]/20 to-indigo-500/20" />
          <div className="mt-2 h-3 rounded bg-[var(--brand-blue)]" />
        </div>
      </div>
    </div>
  );
}

const problems = [
  "Trage laadtijden — bezoekers haken af binnen 3 seconden",
  "Slecht mobiel — meer dan helft van je traffic vertrekt",
  "Onduidelijke navigatie en zwakke CTA's",
  "Geen meetbare conversie — alleen 'mooi'",
  "Website is een visitekaartje in plaats van een verkoopmotor",
];

const features = [
  { icon: Zap, t: "Razendsnel", d: "Sub-1 seconde laadtijden via moderne tech stack en geoptimaliseerde assets." },
  { icon: Smartphone, t: "Mobile-first", d: "Ontworpen voor smartphone — niet als afterthought op een desktop design." },
  { icon: MousePointerClick, t: "Conversie-gericht", d: "Iedere sectie heeft één duidelijk doel en CTA — geen ruis." },
  { icon: Search, t: "SEO foundation", d: "Schema, semantische structuur en perfect Core Web Vitals out of the box." },
  { icon: ShieldCheck, t: "Veilig & schaalbaar", d: "Moderne hosting, automatische backups en zero-downtime updates." },
  { icon: Monitor, t: "CMS vrijheid", d: "Beheer zelf wat je wilt aanpassen — zonder developer dependencies." },
];

function ScoreRing({ label, value, color }: { label: string; value: number; color: string }) {
  const c = 2 * Math.PI * 32;
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg viewBox="0 0 80 80" className="size-24">
          <circle cx="40" cy="40" r="32" fill="none" stroke="#f1f5f9" strokeWidth="6" />
          <circle cx="40" cy="40" r="32" fill="none" stroke={color} strokeWidth="6" strokeDasharray={`${(value/100)*c} ${c}`} strokeLinecap="round" transform="rotate(-90 40 40)" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-xl font-extrabold text-[var(--navy)]">{value}</div>
      </div>
      <div className="mt-2 text-xs font-semibold text-slate-600">{label}</div>
    </div>
  );
}

const process = [
  { s: "01", t: "Discovery", d: "Doelgroep, doelen, sitemap en messaging." },
  { s: "02", t: "Design", d: "UX wireframes en hi-fi design in jouw merk." },
  { s: "03", t: "Build", d: "Razendsnelle implementatie met CMS naar keuze." },
  { s: "04", t: "Launch & Grow", d: "Go-live, meetplan en doorlopende optimalisatie." },
];

const faqs = [
  { q: "Hoe lang duurt een website project?", a: "Standaard 6 tot 10 weken van kick-off tot launch — afhankelijk van scope en feedback-snelheid." },
  { q: "Welke CMS gebruiken jullie?", a: "We kiezen op basis van jouw situatie: Webflow, WordPress (headless), Sanity of een custom stack." },
  { q: "Wat kost een website?", a: "Premium websites starten vanaf €8.500. In een kennismaking schetsen we direct wat past." },
  { q: "Doen jullie ook hosting en onderhoud?", a: "Ja. Hosting, monitoring, backups en doorlopende doorontwikkeling via een retainer." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Webdesign"
        title={<>Een website die <span className="text-[var(--brand-blue)]">verkoopt</span> — niet alleen mooi is</>}
        description="Premium websites die razendsnel laden, mobiel perfect zijn en bezoekers omzetten in klanten. Strategie, design en development in één team."
        bullets={["Sub-1s laadtijden", "Mobile-first", "Conversie-gericht"]}
        primaryCta={{ to: "/contact", label: "Vraag webdesign offerte aan" }}
        visual={<DeviceMockup />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Het probleem</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Mooi is niet genoeg</h2>
            <p className="mt-4 text-slate-500">Veel websites zien er prima uit, maar presteren niet. Snelheid, mobiel en conversie zijn de échte verschilmakers.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {problems.map(p=>(
              <div key={p} className="flex items-start gap-3 rounded-2xl bg-white ring-1 ring-slate-100 p-5">
                <span className="size-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0"><X className="size-4" /></span>
                <span className="text-sm text-slate-700 leading-relaxed pt-1">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Wat je krijgt</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Premium fundament voor groei</h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(f=>(
              <div key={f.t} className="rounded-2xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-slate-100 p-7">
                <div className="size-12 rounded-2xl bg-[var(--brand-blue)] text-white flex items-center justify-center"><f.icon className="size-5" /></div>
                <h3 className="mt-4 font-bold text-[var(--navy)]">{f.t}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-900 to-[var(--navy)] py-24 text-white relative overflow-hidden">
        <div className="absolute -right-32 -top-20 size-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -left-32 -bottom-20 size-96 rounded-full bg-[var(--brand-blue)]/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Performance scores</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Lighthouse score: perfectie</h2>
            <p className="mt-4 text-slate-300">Elke website die wij bouwen scoort minimaal 95+ op de Core Web Vitals. Snelheid is geen extra — het is standaard.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <ScoreRing label="Performance" value={98} color="#10b981" />
            <ScoreRing label="Accessibility" value={100} color="#10b981" />
            <ScoreRing label="Best Practices" value={100} color="#10b981" />
            <ScoreRing label="SEO" value={100} color="#10b981" />
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Proces</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Van briefing tot launch</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map((p,i)=>(
              <div key={p.s} className="relative rounded-2xl bg-slate-50 ring-1 ring-slate-100 p-6">
                <div className="text-4xl font-extrabold text-[var(--brand-blue)]/30">{p.s}</div>
                <h3 className="mt-2 font-bold text-[var(--navy)]">{p.t}</h3>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{p.d}</p>
                {i < process.length-1 && <div className="hidden lg:flex absolute -right-3 top-1/2 size-6 rounded-full bg-white ring-1 ring-slate-100 items-center justify-center text-[var(--brand-blue)] z-10">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">FAQ</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Veelgestelde vragen</h2>
          </div>
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {faqs.map((f,i)=>(
              <AccordionItem key={f.q} value={`i-${i}`} className="rounded-2xl bg-white ring-1 ring-slate-100 px-5 border-0">
                <AccordionTrigger className="text-left text-[var(--navy)] font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTASection title="Klaar voor een website die wél verkoopt?" subtitle="Vraag een vrijblijvende offerte aan. Binnen 24 uur reactie." secondary={{ to: "/cases", label: "Bekijk webdesign cases" }} />
    </>
  );
}
