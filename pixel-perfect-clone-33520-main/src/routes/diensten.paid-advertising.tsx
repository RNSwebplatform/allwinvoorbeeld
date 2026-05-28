import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, TrendingDown, Zap, Target as TargetIcon, X, Check, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MockupFrame } from "@/components/site/MockupFrame";
import { CTASection } from "@/components/site/CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/diensten/paid-advertising")({
  head: () => ({
    meta: [
      { title: "Paid Advertising | Campagnes met ROI — Allwin" },
      { name: "description", content: "Performance advertising op Google, Meta en LinkedIn. Server-side tracking, smart bidding en wekelijkse optimalisatie voor meetbare ROI." },
      { property: "og:title", content: "Paid Advertising — Allwin Advertising" },
      { property: "og:description", content: "Multi-channel performance campagnes die meetbaar leads en omzet opleveren." },
    ],
  }),
  component: Page,
});

function MultiChannelDashboard() {
  const channels = [
    { name: "Google Ads", spend: "€12.4k", roas: "4.8x", trend: "up", color: "bg-blue-500" },
    { name: "Meta Ads", spend: "€8.2k", roas: "3.6x", trend: "up", color: "bg-indigo-500" },
    { name: "LinkedIn", spend: "€4.1k", roas: "2.9x", trend: "up", color: "bg-sky-500" },
  ];
  return (
    <MockupFrame>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">Performance — laatste 30 dagen</p>
          <div className="mt-1 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-[var(--navy)]">€102.480</span>
            <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-500"><ArrowUpRight className="size-4" />+38%</span>
          </div>
          <div className="text-xs text-slate-400">Omzet uit paid kanalen</div>
        </div>
        <div className="rounded-xl bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] px-3 py-2 text-xs font-bold">ROAS 4.1x</div>
      </div>
      <svg viewBox="0 0 320 80" className="mt-5 w-full h-20">
        <defs><linearGradient id="pa-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity=".3"/><stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/></linearGradient></defs>
        <path d="M0,60 L40,52 L80,55 L120,40 L160,42 L200,28 L240,30 L280,15 L320,10 L320,80 L0,80 Z" fill="url(#pa-g)" />
        <path d="M0,60 L40,52 L80,55 L120,40 L160,42 L200,28 L240,30 L280,15 L320,10" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
      </svg>
      <div className="mt-4 space-y-2">
        {channels.map(c => (
          <div key={c.name} className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
            <span className={`size-2 rounded-full ${c.color}`} />
            <span className="text-sm font-semibold text-[var(--navy)] flex-1">{c.name}</span>
            <span className="text-xs text-slate-500">{c.spend}</span>
            <span className="text-xs font-bold text-emerald-500 inline-flex items-center gap-0.5">{c.roas} <TrendingUp className="size-3" /></span>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
}

const problems = [
  "Klikken zonder conversies — verkeerde doelgroep of boodschap",
  "Geen idee wat de échte kosten per lead of ROAS zijn",
  "Tracking lekt door cookiebeperkingen en attributieproblemen",
  "Campagnes draaien op automatische piloot zonder optimalisatie",
  "Budget verbrand op campagnes die nooit gaan presteren",
];

const channels = [
  { name: "Google Ads", desc: "Search, Performance Max, Shopping, YouTube en Demand Gen." },
  { name: "Meta Ads", desc: "Facebook & Instagram lead gen, conversion en remarketing." },
  { name: "LinkedIn Ads", desc: "B2B leadgen met scherpe job- en account-targeting." },
  { name: "TikTok Ads", desc: "Creative-first campagnes voor consumentenbereik." },
  { name: "Microsoft Ads", desc: "Aanvullend search bereik op Bing met lagere CPC's." },
  { name: "Display & Video", desc: "Awareness en remarketing via display, YouTube en CTV." },
];

function FunnelStage({ label, desc, width, color }: { label: string; desc: string; width: string; color: string }) {
  return (
    <div className={`${color} rounded-2xl px-6 py-5 mx-auto`} style={{ width }}>
      <div className="text-xs font-bold tracking-wider opacity-80 uppercase">{label}</div>
      <div className="mt-1 text-sm font-semibold">{desc}</div>
    </div>
  );
}

const results = [
  { v: "−38%", l: "CPL", s: "Gemiddelde daling kosten per lead", up: false },
  { v: "4.1x", l: "ROAS", s: "Multi-channel return on ad spend", up: true },
  { v: "+72%", l: "Conversies", s: "Door creative en funnel werk", up: true },
  { v: "−28%", l: "CPA", s: "Lagere kosten per acquisitie", up: false },
];

const faqs = [
  { q: "Werken jullie met vaste contracten?", a: "Nee. Je blijft klant omdat we presteren, niet omdat je vastzit." },
  { q: "Wat is een minimaal mediabudget?", a: "Voor zinvolle resultaten adviseren we vanaf €1.500 mediabudget per maand per kanaal." },
  { q: "Hoe snel zien we resultaat?", a: "Eerste data binnen 1-2 weken. Betrouwbare conclusies en optimalisatie binnen 4-8 weken." },
  { q: "Doen jullie ook tracking-setup?", a: "Ja, inclusief GTM server-side tracking, enhanced conversions en consent mode v2." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Paid Advertising"
        title={<>Meer leads. Minder verspilling. <span className="text-[var(--brand-blue)]">Meetbare ROI.</span></>}
        description="Performance campagnes op elk relevant kanaal — gestuurd door echte data, scherpe tracking en wekelijkse optimalisatie."
        bullets={["Multi-channel", "Server-side tracking", "Wekelijkse optimalisatie"]}
        primaryCta={{ to: "/contact", label: "Vraag campagne-audit aan" }}
        visual={<MultiChannelDashboard />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Het probleem</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Veel adverteren, weinig rendement</h2>
            <p className="mt-4 text-slate-500">Adverteren is makkelijk — winstgevend adverteren is een vak. Deze problemen zien we keer op keer terug bij nieuwe klanten.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {problems.map(p => (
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
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Kanalen</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Waar wij voor jou draaien</h2>
            <p className="mt-4 text-slate-500">Niet ieder kanaal werkt voor ieder bedrijf. We kiezen onderbouwd waar jouw doelgroep zit en waar het rendement het hoogst is.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {channels.map(c => (
              <div key={c.name} className="rounded-2xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-slate-100 p-6 hover:ring-[var(--brand-blue)]/30 transition-all">
                <div className="flex items-center gap-3">
                  <span className="size-10 rounded-xl bg-[var(--brand-blue)] text-white flex items-center justify-center"><Zap className="size-5" /></span>
                  <h3 className="font-bold text-[var(--navy)]">{c.name}</h3>
                </div>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-50 to-white py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Funnel aanpak</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">De juiste boodschap op het juiste moment</h2>
          </div>
          <div className="mt-12 space-y-3">
            <FunnelStage label="Awareness" desc="Eerste contact via display, social en YouTube" width="100%" color="bg-[var(--brand-blue)]/10 text-[var(--navy)]" />
            <FunnelStage label="Consideration" desc="Engagement-creatives en retargeting met bewijs" width="80%" color="bg-[var(--brand-blue)]/25 text-[var(--navy)]" />
            <FunnelStage label="Conversion" desc="Search, shopping en intent-driven lead forms" width="60%" color="bg-[var(--brand-blue)] text-white" />
            <FunnelStage label="Retention" desc="Remarketing, lookalikes en cross-sell campagnes" width="42%" color="bg-[var(--brand-blue-strong)] text-white" />
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Tracking & data</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Eerlijke data om écht op te sturen</h2>
            <p className="mt-4 text-slate-500 leading-relaxed">Zonder solide tracking is paid advertising gokken. Wij zetten een datalaag op die ook standhoudt in een cookieloze wereld.</p>
            <ul className="mt-6 space-y-3">
              {["GTM server-side container", "Enhanced conversions & CAPI", "Consent mode v2 compliant", "First-party data activatie", "Attributie & MMM modellen"].map(p=>(
                <li key={p} className="flex items-center gap-3 text-sm text-slate-700"><Check className="size-4 text-[var(--brand-blue)]" />{p}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-slate-900 text-slate-200 p-6 font-mono text-xs shadow-2xl">
            <div className="flex gap-1.5 mb-4"><span className="size-2.5 rounded-full bg-red-400"/><span className="size-2.5 rounded-full bg-amber-400"/><span className="size-2.5 rounded-full bg-emerald-400"/></div>
            <pre className="overflow-x-auto"><code>{`dataLayer.push({
  event: "purchase",
  ecommerce: {
    transaction_id: "INV-2840",
    value: 1240.00,
    currency: "EUR",
    user_data: {
      email_hash: "sha256:e3b0...",
      phone_hash: "sha256:c44b..."
    }
  }
})`}</code></pre>
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] py-24 text-white relative overflow-hidden">
        <div className="absolute -right-32 top-10 size-96 rounded-full bg-[var(--brand-blue)]/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Resultaten</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">KPI's waar we op sturen</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.map(k=>(
              <div key={k.l} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 backdrop-blur">
                {k.up ? <ArrowUpRight className="size-5 text-emerald-400" /> : <ArrowDownRight className="size-5 text-emerald-400" />}
                <div className="mt-3 text-4xl font-extrabold">{k.v}</div>
                <div className="mt-2 text-sm font-semibold">{k.l}</div>
                <div className="mt-1 text-xs text-slate-300">{k.s}</div>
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

      <CTASection title="Klaar voor campagnes die écht presteren?" subtitle="Vraag een gratis campagne-audit aan. We laten zien waar het grootste rendement ligt." secondary={{ to: "/groei-scan", label: "Vraag groei scan aan" }} />
    </>
  );
}
