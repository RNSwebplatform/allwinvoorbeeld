import { createFileRoute } from "@tanstack/react-router";
import { Search, Wrench, FileText, Link2, ArrowUp, ArrowDown, Minus, X, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MockupFrame } from "@/components/site/MockupFrame";
import { CTASection } from "@/components/site/CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/diensten/seo")({
  head: () => ({
    meta: [
      { title: "SEO | Duurzame organische groei — Allwin Advertising" },
      { name: "description", content: "Technische SEO, contentstrategie en linkbuilding die zorgen voor duurzame rankings, kwalitatief verkeer en lagere acquisitiekosten." },
      { property: "og:title", content: "SEO — Allwin Advertising" },
      { property: "og:description", content: "Hogere posities in Google. Meer organisch verkeer. Lagere CAC." },
    ],
  }),
  component: Page,
});

function RankingsTable() {
  const rows = [
    { kw: "marketing bureau eindhoven", vol: "1.6K", pos: 1, change: 4 },
    { kw: "google ads specialist", vol: "880", pos: 2, change: 6 },
    { kw: "seo bureau noord brabant", vol: "590", pos: 3, change: 11 },
    { kw: "performance marketing", vol: "2.4K", pos: 5, change: 8 },
    { kw: "growth marketing agency", vol: "720", pos: 7, change: 3 },
    { kw: "conversie optimalisatie", vol: "480", pos: 4, change: 0 },
  ];
  return (
    <MockupFrame padding="p-5">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <p className="text-xs text-slate-500">Top rankings — laatste 90 dagen</p>
          <div className="mt-1 text-2xl font-extrabold text-[var(--navy)]">+248 keywords</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-500">Organisch verkeer</div>
          <div className="text-2xl font-extrabold text-emerald-500">+184%</div>
        </div>
      </div>
      <div className="mt-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase grid grid-cols-12 px-2 py-2">
        <div className="col-span-6">Zoekwoord</div>
        <div className="col-span-2 text-right">Volume</div>
        <div className="col-span-2 text-right">Positie</div>
        <div className="col-span-2 text-right">Δ</div>
      </div>
      <div className="space-y-1">
        {rows.map(r=>(
          <div key={r.kw} className="grid grid-cols-12 items-center rounded-lg px-2 py-2.5 hover:bg-slate-50 text-sm">
            <div className="col-span-6 font-semibold text-[var(--navy)] truncate">{r.kw}</div>
            <div className="col-span-2 text-right text-slate-500 text-xs">{r.vol}</div>
            <div className="col-span-2 text-right">
              <span className={`inline-flex items-center justify-center size-7 rounded-full text-xs font-bold ${r.pos <= 3 ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-600"}`}>{r.pos}</span>
            </div>
            <div className="col-span-2 text-right">
              {r.change > 0 ? (
                <span className="inline-flex items-center gap-0.5 text-emerald-500 text-xs font-bold"><ArrowUp className="size-3" />{r.change}</span>
              ) : r.change < 0 ? (
                <span className="inline-flex items-center gap-0.5 text-red-500 text-xs font-bold"><ArrowDown className="size-3" />{Math.abs(r.change)}</span>
              ) : (
                <span className="inline-flex items-center text-slate-400 text-xs"><Minus className="size-3" /></span>
              )}
            </div>
          </div>
        ))}
      </div>
    </MockupFrame>
  );
}

const problems = [
  "Onvindbaar in Google ondanks een mooie website",
  "Content die wel mooi is, maar niet rankt",
  "Technische SEO-fouten (Core Web Vitals, indexatie, hreflang)",
  "Geen autoriteit — concurrenten met meer backlinks staan hoger",
  "Verkeer dat niet converteert — verkeerde zoekintentie",
];

const pillars = [
  { icon: Wrench, name: "Technische SEO", desc: "De basis op orde: snelheid, crawlbaarheid, structured data en architectuur.", items: ["Core Web Vitals", "Indexatie & sitemaps", "Schema.org & rich results", "Internal linking"] },
  { icon: FileText, name: "Content & On-page", desc: "Inhoud die rankt én converteert — afgestemd op zoekintentie per fase.", items: ["Keyword & intent research", "Topic clusters", "On-page optimalisatie", "Content refresh & gap"] },
  { icon: Link2, name: "Autoriteit & Linkbuilding", desc: "Domain authority opbouwen met relevante, hoogwaardige links.", items: ["Digital PR", "Outreach campagnes", "Branded mentions", "Disavow audit"] },
];

const workflow = [
  { m: "Maand 1", t: "Audit & strategie", d: "Volledige technische audit, content gap analyse en keyword strategie." },
  { m: "Maand 1-2", t: "Quick wins", d: "Direct fixen van indexatie, on-page en interne links voor snelle uplift." },
  { m: "Maand 2-6", t: "Content & autoriteit", d: "Maandelijkse content productie en linkbuilding campagnes." },
  { m: "Doorlopend", t: "Meten & optimaliseren", d: "Wekelijkse monitoring, maandelijkse rapportage en strategische bijsturing." },
];

const results = [
  { v: "+184%", l: "Organisch verkeer", s: "Gemiddelde groei na 12 maanden" },
  { v: "+248", l: "Nieuwe rankings", s: "In top-10 op kerntermen" },
  { v: "−42%", l: "CAC", s: "Lagere acquisitiekosten door SEO" },
  { v: "3.6x", l: "Organisch ROI", s: "vs. paid op zelfde termen" },
];

const faqs = [
  { q: "Hoe lang duurt het voordat ik resultaat zie?", a: "Quick wins binnen 4-8 weken. Structurele groei vanaf 3-6 maanden. SEO is een lange-termijn investering met blijvend rendement." },
  { q: "Doen jullie ook lokale SEO?", a: "Ja. Google Business Profile, lokale citations, NAP consistentie en lokale landingspagina's per vestiging." },
  { q: "Schrijven jullie ook content?", a: "Ja. SEO-strategen, copywriters en specialisten werken samen aan content die rankt én verkoopt." },
  { q: "Werken jullie met internationale SEO?", a: "Ja. Hreflang, internationale domeinstructuur, lokalisatie en internationale linkbuilding." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="SEO"
        title={<>Duurzame groei via <span className="text-[var(--brand-blue)]">organisch verkeer</span></>}
        description="Hogere rankings, kwalitatief verkeer en lagere acquisitiekosten. SEO die de juiste bezoekers brengt — en blijft brengen."
        bullets={["Techniek + Content + Autoriteit", "Maandelijkse rapportage", "Conversie-focus"]}
        primaryCta={{ to: "/contact", label: "Vraag SEO audit aan" }}
        visual={<RankingsTable />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Waarom SEO bij jou stokt</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Mooie website. Geen vindbaarheid.</h2>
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
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Drie pijlers</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Wat duurzame SEO écht inhoudt</h2>
            <p className="mt-4 text-slate-500">Tactieken werken niet zonder strategie. We bouwen tegelijk aan techniek, content én autoriteit — alleen die combinatie levert resultaat.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {pillars.map(p=>(
              <div key={p.name} className="rounded-3xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-slate-100 p-8 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition-shadow">
                <div className="size-14 rounded-2xl bg-[var(--brand-blue)] text-white flex items-center justify-center"><p.icon className="size-6" /></div>
                <h3 className="mt-5 text-xl font-extrabold text-[var(--navy)]">{p.name}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{p.desc}</p>
                <ul className="mt-5 space-y-2">
                  {p.items.map(i=>(
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700"><Check className="size-4 mt-0.5 text-[var(--brand-blue)] shrink-0" />{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">SEO workflow</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Zo bouwen we aan rankings</h2>
          </div>
          <div className="mt-12 max-w-3xl mx-auto space-y-4">
            {workflow.map((s,i)=>(
              <div key={s.t} className="flex gap-5">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="size-12 rounded-full bg-[var(--brand-blue)] text-white font-bold flex items-center justify-center">{i+1}</div>
                  {i < workflow.length-1 && <div className="w-0.5 flex-1 bg-[var(--brand-blue)]/20 my-2" />}
                </div>
                <div className="flex-1 rounded-2xl bg-white ring-1 ring-slate-100 p-5 mb-3">
                  <div className="text-xs font-bold text-[var(--brand-blue)] tracking-wider uppercase">{s.m}</div>
                  <div className="mt-1 font-bold text-[var(--navy)]">{s.t}</div>
                  <div className="mt-1 text-sm text-slate-500">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] py-24 text-white relative overflow-hidden">
        <div className="absolute -right-32 -top-20 size-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Resultaten</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Organische groei is compounding</h2>
              <p className="mt-4 text-slate-300">Eén keer goed gebouwde rankings blijven verkeer en leads opleveren — maand na maand, zonder advertentiebudget.</p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {results.map(k=>(
                <div key={k.l} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 backdrop-blur">
                  <Search className="size-5 text-emerald-400" />
                  <div className="mt-3 text-4xl font-extrabold">{k.v}</div>
                  <div className="mt-2 text-sm font-semibold">{k.l}</div>
                  <div className="mt-1 text-xs text-slate-300">{k.s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">FAQ</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Veelgestelde vragen</h2>
          </div>
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {faqs.map((f,i)=>(
              <AccordionItem key={f.q} value={`i-${i}`} className="rounded-2xl bg-slate-50 ring-1 ring-slate-100 px-5 border-0">
                <AccordionTrigger className="text-left text-[var(--navy)] font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTASection title="Klaar om bovenaan Google te staan?" subtitle="Vraag een SEO audit aan. We brengen je grootste kansen concreet in kaart." secondary={{ to: "/groei-scan", label: "Vraag groei scan aan" }} />
    </>
  );
}
