import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Compass, Map, Users, Layers, LineChart, ArrowRight, Check, X } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MockupFrame } from "@/components/site/MockupFrame";
import { CTASection } from "@/components/site/CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/diensten/marketing-strategie")({
  head: () => ({
    meta: [
      { title: "Marketing Strategie | Schaalbare groei — Allwin" },
      { name: "description", content: "Een marketingstrategie die richting, focus en rendement geeft. Positionering, funnel, kanalen en KPI's in één strategisch plan." },
      { property: "og:title", content: "Marketing Strategie — Allwin Advertising" },
      { property: "og:description", content: "Van losse acties naar voorspelbare groei. Strategie die je hele organisatie aanlijnt." },
    ],
  }),
  component: Page,
});

function StrategyCanvas() {
  const quads = [
    { label: "Doelgroep", desc: "ICP & persona's", color: "from-blue-500/15 to-blue-500/5" },
    { label: "Positionering", desc: "Onderscheidend verhaal", color: "from-indigo-500/15 to-indigo-500/5" },
    { label: "Funnel", desc: "Awareness → Sales", color: "from-emerald-500/15 to-emerald-500/5" },
    { label: "KPI's", desc: "Meetbare doelen", color: "from-amber-500/15 to-amber-500/5" },
  ];
  return (
    <MockupFrame>
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold tracking-[0.2em] text-slate-400 uppercase">Strategie canvas</p>
        <div className="flex gap-1">{[0,1,2].map(i=><span key={i} className="size-1.5 rounded-full bg-slate-200" />)}</div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {quads.map(q => (
          <div key={q.label} className={`rounded-2xl bg-gradient-to-br ${q.color} p-5 ring-1 ring-slate-100`}>
            <div className="text-sm font-bold text-[var(--navy)]">{q.label}</div>
            <div className="mt-1 text-xs text-slate-500">{q.desc}</div>
            <div className="mt-3 space-y-1">
              {[0.85,0.6,0.4].map((w,i)=>(
                <div key={i} className="h-1.5 rounded-full bg-white/70" style={{ width: `${w*100}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-[var(--navy)] text-white p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="opacity-70">90-dagen roadmap</span>
          <span className="font-bold">Q1 — Foundation</span>
        </div>
        <div className="mt-3 flex gap-1">
          {Array.from({length: 12}).map((_,i)=>(
            <div key={i} className={`h-2 flex-1 rounded ${i<5 ? "bg-[var(--brand-blue)]" : "bg-white/15"}`} />
          ))}
        </div>
      </div>
    </MockupFrame>
  );
}

const problems = [
  "Losse campagnes zonder samenhang of richting",
  "Onduidelijke doelgroep — iedereen is de doelgroep",
  "Verkeerde kanaalkeuzes die niet bij je klant passen",
  "Marketing en sales spreken een andere taal",
  "Geen meetbare doelen — geen idee wat werkt",
];

const pillars = [
  { num: "01", title: "Foundation", desc: "Doelgroep, positionering, propositie en boodschap die de markt raakt.", points: ["ICP & persona's", "Concurrentieanalyse", "Value proposition", "Messaging framework"] },
  { num: "02", title: "Channels", desc: "Onderbouwde keuze welke kanalen jouw klant brengen — en welke niet.", points: ["Kanaal-mix", "Funnel per fase", "Content strategie", "Owned / paid / earned"] },
  { num: "03", title: "Execution", desc: "Concrete 90-dagen roadmap met prioriteiten, eigenaarschap en KPI's.", points: ["Roadmap & sprints", "KPI dashboards", "Quarterly reviews", "Test & learn cyclus"] },
];

const audience = [
  { title: "Scale-ups in groeifase", desc: "Organisaties die de stap willen maken van ad-hoc naar voorspelbare groei." },
  { title: "MKB met inefficiënte marketing", desc: "Bedrijven die wél investeren in marketing maar te weinig terugzien." },
  { title: "Teams die richting missen", desc: "Marketing- of salesteams die elke maand opnieuw beginnen." },
];

const faqs = [
  { q: "Hoe lang duurt een strategietraject?", a: "Doorlooptijd is 3 tot 6 weken — afhankelijk van complexiteit en stakeholder-beschikbaarheid." },
  { q: "Voeren jullie de strategie ook uit?", a: "Optioneel. We leveren losstaand het strategiedocument op, of nemen daarna ook campagnes, SEO en content over." },
  { q: "Werken jullie met onze interne marketeer?", a: "Ja. We vullen interne teams aan met strategische expertise en zorgen voor een werkbaar plan dat jouw team kan uitvoeren." },
  { q: "Wat is de investering?", a: "Vanaf een vast tarief op basis van scope. In een kennismaking schetsen we direct wat past." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Marketing Strategie"
        title={<>Slimme marketing begint met een <span className="text-[var(--brand-blue)]">sterke strategie</span></>}
        description="Wij helpen bedrijven groeien met een schaalbare marketingstrategie, gebaseerd op data, positionering en commerciële doelstellingen. Eén plan dat marketing, sales en directie aanlijnt."
        bullets={["Heldere positionering", "Onderbouwde kanalen", "Meetbare KPI's"]}
        primaryCta={{ to: "/contact", label: "Plan strategiegesprek" }}
        secondaryCta={{ to: "/cases", label: "Bekijk strategie cases" }}
        visual={<StrategyCanvas />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Waarom strategie eerst</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Marketing zonder strategie is geld lekken</h2>
            <p className="mt-4 text-slate-500 leading-relaxed">Ad-hoc campagnes leveren ad-hoc resultaten. Met een sterk fundament weet je niet alleen wat je doet — maar ook waarom, voor wie en met welk verwacht resultaat.</p>
          </div>
          <ul className="lg:col-span-7 space-y-3">
            {problems.map(p => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-white ring-1 ring-slate-100 p-4">
                <span className="size-7 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0"><X className="size-4" /></span>
                <span className="text-sm text-slate-700 leading-relaxed pt-1">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Ons framework</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Drie lagen die elkaar versterken</h2>
            <p className="mt-4 text-slate-500">Foundation → Channels → Execution. Geen losse losse stukken, maar één samenhangend strategisch geheel.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {pillars.map(p => (
              <div key={p.num} className="relative rounded-3xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-slate-100 p-7 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition-shadow">
                <div className="absolute -top-4 left-7 rounded-full bg-[var(--brand-blue)] text-white text-xs font-bold px-3 py-1.5">{p.num}</div>
                <h3 className="mt-4 text-xl font-extrabold text-[var(--navy)]">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{p.desc}</p>
                <ul className="mt-5 space-y-2">
                  {p.points.map(pt => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-slate-700"><Check className="size-4 mt-0.5 text-[var(--brand-blue)] shrink-0" />{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] py-24 text-white relative overflow-hidden">
        <div className="absolute -left-32 top-20 size-96 rounded-full bg-[var(--brand-blue)]/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Onze werkwijze</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Van inzicht naar uitvoering in 6 weken</h2>
              <p className="mt-4 text-slate-300 max-w-md">Een gestructureerd traject met sessies, deliverables en heldere deadlines. Geen eindeloze workshops — wel concrete output.</p>
            </div>
            <div className="space-y-3">
              {[
                { w: "Week 1-2", t: "Discovery", d: "Werksessies, klantinterviews, data-analyse." },
                { w: "Week 3-4", t: "Strategie", d: "Positionering, funnel en kanaalkeuzes onderbouwd." },
                { w: "Week 5", t: "Roadmap", d: "90-dagen plan met prioriteiten en eigenaarschap." },
                { w: "Week 6+", t: "Uitvoering", d: "Implementatie, meten en bijsturen." },
              ].map(s => (
                <div key={s.w} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5 backdrop-blur flex gap-5 items-center">
                  <div className="text-xs font-bold text-[var(--brand-blue)] tracking-wider w-20 shrink-0">{s.w}</div>
                  <div className="flex-1">
                    <div className="font-bold">{s.t}</div>
                    <div className="text-sm text-slate-300">{s.d}</div>
                  </div>
                  <Compass className="size-5 text-white/40" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Voor wie</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Wanneer wij van waarde zijn</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {audience.map(a => (
              <div key={a.title} className="rounded-2xl ring-1 ring-slate-100 p-7 bg-gradient-to-br from-white to-slate-50">
                <div className="size-11 rounded-full bg-[var(--brand-blue)] text-white flex items-center justify-center"><Users className="size-5" /></div>
                <h3 className="mt-4 text-base font-bold text-[var(--navy)]">{a.title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Veelgestelde vragen</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Antwoorden vooraf</h2>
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

      <CTASection
        title="Klaar voor een strategie die werkt?"
        subtitle="In een vrijblijvend strategiegesprek brengen we je grootste groeikansen samen in kaart."
        secondary={{ to: "/groei-scan", label: "Vraag groei scan aan" }}
      />
    </>
  );
}
