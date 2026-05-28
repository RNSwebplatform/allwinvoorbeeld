import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Database, LineChart, PieChart, X, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MockupFrame } from "@/components/site/MockupFrame";
import { CTASection } from "@/components/site/CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/diensten/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics & Rapportage | Eerlijke data — Allwin" },
      { name: "description", content: "GA4, server-side tracking, dashboards en attributie. Eén dashboard met de KPI's die er écht toe doen — om dagelijks op te sturen." },
      { property: "og:title", content: "Analytics & Rapportage — Allwin Advertising" },
      { property: "og:description", content: "Van data chaos naar één dashboard dat directie en marketeers begrijpen." },
    ],
  }),
  component: Page,
});

function Dashboard() {
  return (
    <MockupFrame padding="p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Marketing dashboard</div>
          <div className="text-sm font-bold text-[var(--navy)]">Oktober 2025</div>
        </div>
        <div className="flex gap-1.5">{[0,1,2,3].map(i=><span key={i} className="size-1.5 rounded-full bg-slate-200" />)}</div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { l: "Sessions", v: "84.2k", c: "+24%" },
          { l: "Conv. rate", v: "3.8%", c: "+0.6" },
          { l: "Omzet", v: "€142k", c: "+38%" },
        ].map(k=>(
          <div key={k.l} className="rounded-xl bg-slate-50 p-3">
            <div className="text-[10px] text-slate-500">{k.l}</div>
            <div className="text-lg font-extrabold text-[var(--navy)]">{k.v}</div>
            <div className="text-[10px] font-bold text-emerald-500">{k.c}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-slate-50 p-3">
        <div className="text-[10px] text-slate-500 mb-1">Omzet per kanaal — 7 dagen</div>
        <svg viewBox="0 0 240 60" className="w-full h-16">
          <defs>
            <linearGradient id="da-1" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity=".3"/><stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/></linearGradient>
            <linearGradient id="da-2" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity=".25"/><stop offset="100%" stopColor="#10b981" stopOpacity="0"/></linearGradient>
          </defs>
          <path d="M0,45 L40,38 L80,42 L120,30 L160,32 L200,22 L240,18 L240,60 L0,60 Z" fill="url(#da-1)" />
          <path d="M0,45 L40,38 L80,42 L120,30 L160,32 L200,22 L240,18" fill="none" stroke="#3b82f6" strokeWidth="2" />
          <path d="M0,52 L40,48 L80,50 L120,42 L160,40 L200,32 L240,28 L240,60 L0,60 Z" fill="url(#da-2)" />
          <path d="M0,52 L40,48 L80,50 L120,42 L160,40 L200,32 L240,28" fill="none" stroke="#10b981" strokeWidth="2" />
        </svg>
        <div className="mt-1 flex gap-3 text-[10px]">
          <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-[#3b82f6]"/>Paid</span>
          <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-emerald-500"/>Organic</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-[10px] text-slate-500">Bronnen</div>
          <div className="mt-2 space-y-1.5">
            {[["Google Ads",62],["SEO",24],["LinkedIn",14]].map(([n,w])=>(
              <div key={n as string}>
                <div className="flex justify-between text-[10px] text-slate-500"><span>{n}</span><span className="font-bold text-[var(--navy)]">{w}%</span></div>
                <div className="h-1 rounded bg-slate-200 mt-0.5"><div className="h-full rounded bg-[var(--brand-blue)]" style={{width:`${w}%`}} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <div className="text-[10px] text-slate-500">Funnel</div>
          <div className="mt-2 space-y-1">
            {[["Visit","100%"],["Lead","12%"],["Sale","3.8%"]].map(([s,p])=>(
              <div key={s as string} className="flex items-center gap-2 text-[10px]">
                <div className="flex-1 h-3 rounded bg-[var(--brand-blue)]/15 overflow-hidden"><div className="h-full bg-[var(--brand-blue)]" style={{width:p as string}} /></div>
                <span className="text-slate-500 w-12">{s} {p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}

const problems = [
  "Data uit Google, Meta en LinkedIn zegt allemaal iets anders",
  "Rapportages die niemand leest — ondoorgrondelijke screenshots",
  "Geen scheiding tussen nieuwe en bestaande klanten",
  "Tracking lekt door cookieblokkades — beslissingen op fout",
  "Directie ziet andere cijfers dan marketing",
];

const pillars = [
  { i: BarChart3, t: "Acquisitie", d: "Waar komen bezoekers vandaan en hoeveel kost een lead per kanaal." },
  { i: LineChart, t: "Gedrag", d: "Wat doen bezoekers op je site — heatmaps, journey en intent." },
  { i: PieChart, t: "Conversie", d: "Welke campagnes converteren écht — tot deal-niveau." },
  { i: Database, t: "Omzet", d: "ROAS, ROI en LTV gekoppeld aan marketing investeringen." },
];

const stack = [
  { name: "GA4", desc: "Geconfigureerd met events, conversies en custom dimensions" },
  { name: "GTM server-side", desc: "Cookieless tracking en enhanced conversions" },
  { name: "Looker Studio", desc: "Custom dashboards voor directie en marketing" },
  { name: "BigQuery", desc: "Raw data voor diepere analyses en attributie" },
  { name: "HubSpot / CRM", desc: "Marketing data gekoppeld aan sales pipeline" },
  { name: "Hotjar / Clarity", desc: "Kwalitatieve gedragsdata naast je cijfers" },
];

const faqs = [
  { q: "Kunnen jullie GA4 voor ons inrichten?", a: "Ja. Volledige GA4 setup met events, conversies, custom dimensions, audiences en koppelingen met Google Ads en Search Console." },
  { q: "Bouwen jullie ook custom dashboards?", a: "Ja, in Looker Studio of een ander tool. We ontwerpen dashboards voor zowel directie (omzet/ROI) als marketing (kanalen/CPL)." },
  { q: "Werkt jullie tracking ook met cookies geweigerd?", a: "Ja. Met server-side tracking, enhanced conversions en consent mode v2 herstellen we tot 70% van de verloren data." },
  { q: "Doen jullie attributiemodellering?", a: "Ja. Van data-driven attributie in GA4 tot custom MMM modellen op basis van mediabudget en omzet." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Analytics & Rapportage"
        title={<>Eén dashboard. <span className="text-[var(--brand-blue)]">Eerlijke data.</span> Slimmere keuzes.</>}
        description="GA4, server-side tracking, attributie en custom dashboards. Eén bron van waarheid om dagelijks op te sturen — geen losse screenshots meer."
        bullets={["Server-side tracking", "Custom dashboards", "Attributie & MMM"]}
        primaryCta={{ to: "/contact", label: "Plan data demo" }}
        visual={<Dashboard />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Data chaos</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Veel data. Weinig inzicht.</h2>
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
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Wat wij meten</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">De vier lagen van marketing data</h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map(p=>(
              <div key={p.t} className="rounded-2xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-slate-100 p-7">
                <div className="size-12 rounded-2xl bg-[var(--brand-blue)] text-white flex items-center justify-center"><p.i className="size-5" /></div>
                <h3 className="mt-4 font-bold text-[var(--navy)]">{p.t}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-50 to-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Tech stack</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">De tools die wij inzetten</h2>
            <p className="mt-4 text-slate-500">Best-of-breed data stack die meegroeit met jouw organisatie — van eenvoudig GA4 tot enterprise BigQuery.</p>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {stack.map(s=>(
              <div key={s.name} className="rounded-2xl bg-white ring-1 ring-slate-100 p-6 hover:shadow-[0_20px_40px_rgba(15,23,42,0.06)] transition-shadow">
                <div className="text-lg font-extrabold text-[var(--navy)]">{s.name}</div>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] py-24 text-white relative overflow-hidden">
        <div className="absolute -right-32 -top-20 size-96 rounded-full bg-[var(--brand-blue)]/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Voor wie</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Waarom directie & marketing dit waarderen</h2>
              <p className="mt-4 text-slate-300 max-w-md">Eén taal, één dashboard. Geen losse exports of Excel-tovenarij meer.</p>
            </div>
            <ul className="space-y-3">
              {[
                "Directie ziet ROI en omzet per kanaal — niet vanity metrics",
                "Marketing ziet leading indicators om dagelijks op te sturen",
                "Sales ziet welke leads warmer zijn dankzij intent data",
                "Finance kan budgetallocatie onderbouwen met echte ROAS",
              ].map(p=>(
                <li key={p} className="flex items-start gap-3 rounded-xl bg-white/5 ring-1 ring-white/10 p-4">
                  <Check className="size-4 mt-0.5 text-emerald-400 shrink-0" />
                  <span className="text-sm text-slate-200 leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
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

      <CTASection title="Klaar voor één dashboard dat klopt?" subtitle="Plan een data demo. We laten zien hoe jouw data verbinden kan tot één eerlijk dashboard." secondary={{ to: "/groei-scan", label: "Vraag groei scan aan" }} />
    </>
  );
}
