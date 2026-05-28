import { createFileRoute } from "@tanstack/react-router";
import { Search, Sparkles, ShoppingBag, PlaySquare, Monitor, Gauge, Check, X } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MockupFrame } from "@/components/site/MockupFrame";
import { CTASection } from "@/components/site/CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/diensten/google-ads")({
  head: () => ({
    meta: [
      { title: "Google Ads | Specialist met meetbare ROAS — Allwin Advertising" },
      { name: "description", content: "Google Ads beheer door specialisten. Search, Performance Max, Shopping en YouTube met smart bidding, scherpe tracking en wekelijkse optimalisatie." },
      { property: "og:title", content: "Google Ads — Allwin Advertising" },
      { property: "og:description", content: "Bereik klanten op het moment dat ze actief zoeken. Specialistisch Google Ads beheer." },
    ],
  }),
  component: Page,
});

function SerpMockup() {
  return (
    <MockupFrame padding="p-0">
      <div className="bg-slate-50 px-5 py-3 flex items-center gap-2 border-b border-slate-100">
        <div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-red-300"/><span className="size-2.5 rounded-full bg-amber-300"/><span className="size-2.5 rounded-full bg-emerald-300"/></div>
        <div className="flex-1 rounded-full bg-white ring-1 ring-slate-200 text-xs text-slate-500 px-4 py-1.5">google.nl/search?q=marketing+bureau+eindhoven</div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <span className="text-2xl font-bold text-blue-600">G</span>
          <span className="text-2xl font-bold text-red-500">o</span>
          <span className="text-2xl font-bold text-amber-500">o</span>
          <span className="text-2xl font-bold text-blue-600">g</span>
          <span className="text-2xl font-bold text-emerald-500">l</span>
          <span className="text-2xl font-bold text-red-500">e</span>
          <div className="ml-2 flex-1 rounded-full ring-1 ring-slate-200 px-3 py-1.5 text-xs text-slate-500">marketing bureau eindhoven</div>
        </div>
        <div className="mt-4 space-y-3">
          <div className="rounded-xl bg-[var(--brand-blue)]/5 ring-1 ring-[var(--brand-blue)]/20 p-3">
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-[var(--brand-blue)]">SPONSORED · ALLWIN-ADVERTISING.NL</div>
            <div className="mt-1 text-sm font-bold text-[var(--navy)]">Marketing Bureau Eindhoven — Meetbaar Resultaat</div>
            <div className="text-xs text-slate-500">Geen vaste contracten. 15+ jaar ervaring. Strategie · Paid · SEO.</div>
            <div className="mt-2 flex gap-2 text-[10px]">
              {["Cases","Diensten","Groei Scan"].map(t=>(
                <span key={t} className="rounded-md bg-white px-2 py-1 text-slate-600 ring-1 ring-slate-100">{t}</span>
              ))}
            </div>
          </div>
          {[1,2].map(i=>(
            <div key={i} className="px-3 py-2">
              <div className="h-2 rounded bg-slate-200 w-3/4" />
              <div className="mt-1.5 h-2 rounded bg-slate-100 w-full" />
              <div className="mt-1 h-2 rounded bg-slate-100 w-5/6" />
            </div>
          ))}
        </div>
      </div>
      <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-slate-500">Quality Score</span>
        <div className="flex items-center gap-2">
          <div className="w-32 h-1.5 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-emerald-500" style={{width:"92%"}} /></div>
          <span className="font-bold text-emerald-600">9.2 / 10</span>
        </div>
      </div>
    </MockupFrame>
  );
}

const problems = [
  "Veel klikken, geen leads of orders",
  "Te hoge CPC's en lage quality scores",
  "Performance Max die als black box voelt",
  "Geen onderscheid tussen merknaam en niet-merknaam traffic",
  "Verkeerde conversiewaardes — bidding stuurt verkeerd",
];

const campaignTypes = [
  { icon: Search, name: "Search", desc: "Bereik mensen op het moment dat ze actief zoeken naar jouw oplossing.", color: "bg-blue-500" },
  { icon: Sparkles, name: "Performance Max", desc: "AI-aangedreven campagnes over alle Google-kanalen met sterke creative en signals.", color: "bg-indigo-500" },
  { icon: ShoppingBag, name: "Shopping", desc: "E-commerce campagnes met productfeed-optimalisatie en CSS-besparing.", color: "bg-emerald-500" },
  { icon: PlaySquare, name: "YouTube", desc: "Video campagnes voor awareness en remarketing met meetbaar effect.", color: "bg-red-500" },
  { icon: Monitor, name: "Display & Demand Gen", desc: "Visuele bereik- en consideration-campagnes met scherpe targeting.", color: "bg-amber-500" },
  { icon: Gauge, name: "Smart Bidding", desc: "tROAS / tCPA biedstrategieën met de juiste signalen en waarde-data.", color: "bg-fuchsia-500" },
];

const process = [
  { step: "01", title: "Account audit", desc: "Volledige check van structuur, biedingen, conversies en accountdata." },
  { step: "02", title: "Strategie", desc: "Funnel, campagnetypes, biedstrategie en testplan onderbouwd." },
  { step: "03", title: "Launch", desc: "Campagnes, ad copy, extensies en landingspagina's live." },
  { step: "04", title: "Optimalisatie", desc: "Wekelijkse optimalisatie op zoektermen, biedingen en creatives." },
];

const results = [
  { v: "−34%", l: "CPC", s: "Lagere kosten per klik" },
  { v: "5.2x", l: "ROAS", s: "Op e-commerce campagnes" },
  { v: "+118%", l: "Conversies", s: "Bij gelijkblijvend budget" },
  { v: "9.2", l: "Quality Score", s: "Gemiddelde op kernzoekwoorden" },
];

const faqs = [
  { q: "Beheren jullie ook bestaande accounts?", a: "Ja. We starten altijd met een gratis audit en geven aan waar de grootste kansen liggen voordat we beheer overnemen." },
  { q: "Wat is een goed startbudget?", a: "Vanaf €1.500 mediabudget per maand kunnen we betrouwbaar testen en optimaliseren in de meeste niches." },
  { q: "Werken jullie met smart bidding?", a: "Ja, maar nooit blind. We zorgen eerst voor schone conversiedata en juiste waardes voordat we tROAS of tCPA activeren." },
  { q: "Hoe meten jullie offline conversies?", a: "Via enhanced conversions, GCLID-import en koppelingen met je CRM zoals HubSpot of Pipedrive." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Google Ads"
        title={<>Bereik klanten op het moment dat ze <span className="text-[var(--brand-blue)]">zoeken</span></>}
        description="Specialistisch Google Ads beheer met sterke quality scores, slimme bidding en wekelijkse optimalisatie. Search, Performance Max, Shopping en YouTube onder één dak."
        bullets={["Premier Partner aanpak", "Smart bidding", "Server-side tracking"]}
        primaryCta={{ to: "/contact", label: "Vraag Google Ads audit aan" }}
        visual={<SerpMockup />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Het probleem</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Klikken zijn geen klanten</h2>
              <p className="mt-4 text-slate-500">De meeste accounts blijven onder hun potentieel hangen — vaak door fouten die je pas ziet in een grondige audit.</p>
            </div>
            <ul className="lg:col-span-7 space-y-3">
              {problems.map(p=>(
                <li key={p} className="flex items-start gap-3 rounded-2xl bg-white ring-1 ring-slate-100 p-4">
                  <span className="size-7 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0"><X className="size-4" /></span>
                  <span className="text-sm text-slate-700 leading-relaxed pt-1">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Campagnetypes</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Het complete Google ecosysteem</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {campaignTypes.map(c=>(
              <div key={c.name} className="rounded-2xl bg-white ring-1 ring-slate-100 p-7 hover:shadow-[0_20px_40px_rgba(15,23,42,0.06)] transition-shadow">
                <span className={`inline-flex size-12 rounded-2xl ${c.color} text-white items-center justify-center`}><c.icon className="size-5" /></span>
                <h3 className="mt-4 font-bold text-[var(--navy)]">{c.name}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Onze werkwijze</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Van audit tot doorlopende groei</h2>
          </div>
          <div className="mt-12 relative">
            <div className="hidden md:block absolute left-0 right-0 top-12 h-0.5 bg-gradient-to-r from-transparent via-[var(--brand-blue)]/30 to-transparent" />
            <div className="grid md:grid-cols-4 gap-6 relative">
              {process.map(p=>(
                <div key={p.step} className="text-center">
                  <div className="mx-auto size-24 rounded-full bg-white ring-2 ring-[var(--brand-blue)]/20 shadow-lg flex items-center justify-center text-2xl font-extrabold text-[var(--brand-blue)]">{p.step}</div>
                  <h3 className="mt-5 font-bold text-[var(--navy)]">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] py-24 text-white relative overflow-hidden">
        <div className="absolute -left-32 top-10 size-96 rounded-full bg-[var(--brand-blue)]/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">KPI's</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Wat onze klanten zien</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.map(k=>(
              <div key={k.l} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 backdrop-blur">
                <div className="text-5xl font-extrabold text-[var(--brand-blue)]">{k.v}</div>
                <div className="mt-3 text-sm font-semibold">{k.l}</div>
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

      <CTASection title="Klaar voor Google Ads die rendement leveren?" subtitle="Vraag een vrijblijvende audit aan. We laten zien wat werkt, wat lekt en waar groei zit." secondary={{ to: "/groei-scan", label: "Vraag groei scan aan" }} />
    </>
  );
}
