import { createFileRoute } from "@tanstack/react-router";
import { FlaskConical, Eye, Activity, MousePointerClick, X, Check, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MockupFrame } from "@/components/site/MockupFrame";
import { CTASection } from "@/components/site/CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/diensten/cro")({
  head: () => ({
    meta: [
      { title: "CRO | Conversie-optimalisatie & A/B testen — Allwin" },
      { name: "description", content: "Meer halen uit bestaand verkeer. Heatmaps, A/B testen en UX-optimalisatie die je conversieratio meetbaar verhogen." },
      { property: "og:title", content: "Conversie Optimalisatie — Allwin Advertising" },
      { property: "og:description", content: "Datagedreven optimalisatie die élke bezoeker waardevoller maakt." },
    ],
  }),
  component: Page,
});

function ABTestMockup() {
  return (
    <MockupFrame>
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <div className="text-xs text-slate-500">Experiment #47</div>
          <div className="mt-0.5 text-sm font-bold text-[var(--navy)]">Hero CTA — 'Plan demo' vs 'Start gratis'</div>
        </div>
        <span className="rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold tracking-wider px-2.5 py-1 uppercase">Live</span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl ring-1 ring-slate-200 p-4">
          <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Variant A — control</div>
          <div className="mt-2 rounded-md bg-slate-200 h-2 w-4/5" />
          <div className="mt-1.5 rounded-md bg-slate-100 h-2 w-3/5" />
          <div className="mt-3 inline-block rounded-md bg-slate-700 text-white text-[10px] font-bold px-3 py-1.5">Plan demo</div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-[var(--navy)]">2.4%</span>
            <span className="text-[10px] text-slate-400">CVR</span>
          </div>
          <div className="mt-1 text-[10px] text-slate-500">12.840 bezoekers</div>
        </div>
        <div className="rounded-xl ring-2 ring-[var(--brand-blue)] p-4 relative bg-[var(--brand-blue)]/5">
          <span className="absolute -top-2 right-3 rounded-full bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5">WINNER</span>
          <div className="text-[10px] font-bold tracking-wider text-[var(--brand-blue)] uppercase">Variant B</div>
          <div className="mt-2 rounded-md bg-slate-200 h-2 w-4/5" />
          <div className="mt-1.5 rounded-md bg-slate-100 h-2 w-3/5" />
          <div className="mt-3 inline-block rounded-md bg-[var(--brand-blue)] text-white text-[10px] font-bold px-3 py-1.5">Start gratis →</div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-emerald-500">3.8%</span>
            <span className="text-[10px] font-bold text-emerald-500">+58%</span>
          </div>
          <div className="mt-1 text-[10px] text-slate-500">12.910 bezoekers</div>
        </div>
      </div>
      <div className="mt-5 rounded-xl bg-slate-50 p-3 text-xs flex items-center justify-between">
        <span className="text-slate-500">Significantie</span>
        <div className="flex items-center gap-2">
          <div className="w-32 h-1.5 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-emerald-500" style={{width:"96%"}} /></div>
          <span className="font-bold text-emerald-600">96%</span>
        </div>
      </div>
    </MockupFrame>
  );
}

const problems = [
  "Veel verkeer — weinig conversies",
  "Hoge bounce rate op landingspagina's",
  "Lange, complexe formulieren waar bezoekers afhaken",
  "Onduidelijke CTA's en concurrerende boodschappen",
  "Beslissingen op basis van meningen, niet data",
];

const cycle = [
  { n: "01", t: "Onderzoek", d: "Heatmaps, recordings, GA4 en user interviews om frictie te vinden." },
  { n: "02", t: "Hypothese", d: "Prioriteer op impact, kans en moeite (ICE/PIE)." },
  { n: "03", t: "Test", d: "A/B test bouwen, valide draaien en correcte conclusies trekken." },
  { n: "04", t: "Implementeer", d: "Winnaars uitrollen — direct rendement uit huidige traffic." },
];

const tools = ["Hotjar", "Microsoft Clarity", "VWO", "Google Optimize", "Optimizely", "Convert.com"];

const results = [
  { v: "+48%", l: "Conversieratio", s: "Gemiddeld na 6 maanden" },
  { v: "+72%", l: "Lead volume", s: "Bij gelijk mediabudget" },
  { v: "−31%", l: "CPA", s: "Lagere acquisitiekosten" },
  { v: "+22%", l: "AOV", s: "Hogere orderwaarde" },
];

const faqs = [
  { q: "Hoeveel verkeer is nodig voor A/B testen?", a: "Voor valide tests rekenen we op ~1.000 conversies per maand op de te testen pagina. Bij minder verkeer combineren we kwalitatieve research met best-practice optimalisaties." },
  { q: "Hoe lang duurt een CRO traject?", a: "We werken in maandelijkse sprints. Eerste resultaten binnen 2 maanden, echte impact ontstaat door 6+ maanden doorlopend testen." },
  { q: "Welke tools gebruiken jullie?", a: "Onder andere GA4, Microsoft Clarity, Hotjar, VWO en Google Optimize — we adviseren een stack die past bij jouw schaal." },
  { q: "Werkt CRO ook bij B2B met lage volumes?", a: "Ja. Met focus op kwalitatieve research, expert reviews en form-optimalisatie in plaats van klassieke A/B tests." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Conversie Optimalisatie"
        title={<>Meer halen uit <span className="text-[var(--brand-blue)]">bestaand verkeer</span></>}
        description="CRO maakt élke bezoeker waardevoller. Heatmaps, A/B testen en UX-werk dat structureel je conversieratio verhoogt — zonder extra mediabudget."
        bullets={["Heatmaps & recordings", "A/B testen", "Funnel & form optimalisatie"]}
        primaryCta={{ to: "/contact", label: "Vraag CRO scan aan" }}
        visual={<ABTestMockup />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Wat CRO oplost</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Je hoeft niet altijd meer verkeer</h2>
            <p className="mt-4 text-slate-500">Vaak liggen je grootste winsten niet in nieuwe campagnes, maar in het verbeteren van de pagina's waar je al verkeer naartoe stuurt.</p>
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
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">De CRO cyclus</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Onderzoek → Test → Leer → Herhaal</h2>
            <p className="mt-4 text-slate-500">CRO is geen eenmalig project — het is een doorlopende cyclus van testen en leren.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {cycle.map(c=>(
              <div key={c.n} className="relative rounded-2xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-slate-100 p-7">
                <div className="absolute -top-4 left-7 size-10 rounded-full bg-[var(--brand-blue)] text-white font-bold flex items-center justify-center text-sm">{c.n}</div>
                <h3 className="mt-4 font-bold text-[var(--navy)]">{c.t}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-50 to-white py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Research stack</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Data + gedrag = inzicht</h2>
            <p className="mt-4 text-slate-500 leading-relaxed">Cijfers vertellen wát er gebeurt, gebruikersgedrag vertelt waarom. Wij combineren kwantitatief en kwalitatief om écht te begrijpen wat bezoekers tegenhoudt.</p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {[
                { i: Eye, t: "Heatmaps" },
                { i: Activity, t: "Session recordings" },
                { i: MousePointerClick, t: "Click & scroll maps" },
                { i: FlaskConical, t: "A/B & multivariate" },
              ].map(it=>(
                <li key={it.t} className="flex items-center gap-3 rounded-xl bg-white ring-1 ring-slate-100 p-3"><it.i className="size-5 text-[var(--brand-blue)]" /><span className="text-sm font-semibold text-[var(--navy)]">{it.t}</span></li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white ring-1 ring-slate-100 p-6 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
            <div className="text-xs font-bold tracking-wider text-slate-400 uppercase">Tooling stack</div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {tools.map(t=>(
                <div key={t} className="rounded-xl ring-1 ring-slate-100 p-4 text-center text-sm font-semibold text-[var(--navy)] hover:bg-slate-50">{t}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--navy)] py-24 text-white relative overflow-hidden">
        <div className="absolute -right-32 top-10 size-96 rounded-full bg-[var(--brand-blue)]/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 relative">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Resultaten</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Meer omzet uit hetzelfde verkeer</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.map(k=>(
              <div key={k.l} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 backdrop-blur">
                <TrendingUp className="size-5 text-emerald-400" />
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

      <CTASection title="Klaar om meer uit je huidige traffic te halen?" subtitle="Vraag een CRO scan aan — we brengen je grootste conversielekken concreet in kaart." secondary={{ to: "/groei-scan", label: "Vraag groei scan aan" }} />
    </>
  );
}
