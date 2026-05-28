import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ArrowRight,
  Target,
  Megaphone,
  Monitor,
  Search,
  MousePointerClick,
  Share2,
  Filter,
  BarChart3,
  TrendingUp,
  ShoppingCart,
  PieChart as PieIcon,
  Euro,
  Calendar,
  Check,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Allwin Advertising — Eén partner voor je complete groei" },
      { name: "description", content: "Online marketing specialist. Strategie, advertising, SEO, webdesign en CRO — alles onder één dak voor meetbare groei." },
      { property: "og:title", content: "Allwin Advertising — Eén partner voor je complete groei" },
      { property: "og:description", content: "Van strategie tot uitvoering: marketing, advertising, SEO, webdesign en data voor meer leads en omzet." },
    ],
  }),
  component: Index,
});

/* ---------------- Dashboard mockup ---------------- */

function MiniLine({ stroke = "#3b82f6" }: { stroke?: string }) {
  return (
    <svg viewBox="0 0 200 50" className="w-full h-10">
      <path d="M0,38 L25,30 L50,34 L75,22 L100,26 L125,16 L150,20 L175,10 L200,6"
        fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MetricMini({ label, value, delta, stroke = "#3b82f6", deltaColor = "text-emerald-500" }:
  { label: string; value: string; delta: string; stroke?: string; deltaColor?: string }) {
  return (
    <div className="rounded-xl bg-slate-50/70 ring-1 ring-slate-100 p-3">
      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{label}</div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <div className="text-lg font-extrabold text-[var(--navy)]">{value}</div>
        <div className={`text-[10px] font-semibold ${deltaColor}`}>{delta}</div>
      </div>
      <MiniLine stroke={stroke} />
    </div>
  );
}

function CampaignBars() {
  const groups = [
    [40, 28, 18], [55, 35, 22], [38, 30, 14], [70, 42, 26],
    [60, 38, 20], [82, 50, 30], [48, 32, 18],
  ];
  const colors = ["#1e3a8a", "#3b82f6", "#93c5fd"];
  return (
    <svg viewBox="0 0 320 110" className="w-full h-32">
      {[20, 50, 80].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="#f1f5f9" strokeWidth="1" />
      ))}
      {groups.map((g, gi) => (
        g.map((h, bi) => (
          <rect key={`${gi}-${bi}`}
            x={gi * 44 + bi * 11 + 8}
            y={100 - h}
            width="9" height={h} rx="2"
            fill={colors[bi]} />
        ))
      ))}
    </svg>
  );
}

function HeroDashboard() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[var(--brand-blue)]/15 blur-3xl" />
      <div className="pointer-events-none absolute -top-10 -right-10 -z-10 size-48 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="relative rounded-2xl bg-white ring-1 ring-slate-200/70 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.25)] p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm font-bold text-[var(--navy)]">Overzicht prestaties</div>
          <div className="text-[11px] rounded-md bg-slate-100 px-2.5 py-1 text-slate-500 font-medium">1 mei – 31 mei 2026 ▾</div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <MetricMini label="Conversies" value="1.247" delta="+39.7%" stroke="#3b82f6" />
          <MetricMini label="Kosten per lead" value="€18,42" delta="-24.5%" stroke="#10b981" deltaColor="text-emerald-500" />
          <MetricMini label="ROAS" value="7,45" delta="+33.1%" stroke="#6366f1" />
        </div>
        <div className="mt-4 rounded-xl bg-slate-50/70 ring-1 ring-slate-100 p-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-[var(--navy)]">Campagne prestaties</div>
            <div className="text-[10px] text-slate-400">7 dagen</div>
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-[10px] text-slate-500">
            {[["#1e3a8a", "Google Ads"], ["#3b82f6", "Meta Ads"], ["#93c5fd", "LinkedIn Ads"]].map(([c, l]) => (
              <span key={l} className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full" style={{ background: c }} /> {l}
              </span>
            ))}
          </div>
          <CampaignBars />
        </div>
        <div className="mt-3 rounded-xl bg-slate-50/70 ring-1 ring-slate-100 p-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Omzet</div>
            <div className="text-lg font-extrabold text-[var(--navy)]">€86.389 <span className="text-[10px] text-emerald-500 font-semibold">+41.8%</span></div>
          </div>
          <div className="w-32"><MiniLine stroke="#3b82f6" /></div>
        </div>
      </div>
      <div className="absolute -bottom-5 -right-5 size-14 rounded-full bg-[var(--brand-blue)] text-white grid place-items-center shadow-xl shadow-blue-900/30">
        <BarChart3 className="size-6" />
      </div>
    </div>
  );
}

/* ---------------- Sections ---------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="pointer-events-none absolute right-0 top-10 size-[560px] rounded-full bg-[var(--brand-blue)]/12 blur-3xl -z-0" />
      <div className="pointer-events-none absolute -left-32 top-40 size-[420px] rounded-full bg-indigo-500/10 blur-3xl -z-0" />
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-14 items-center relative">
        <div>
          <span className="inline-block rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] text-[11px] font-bold tracking-[0.22em] px-4 py-1.5 uppercase">
            Online marketing specialist
          </span>
          <h1 className="mt-6 text-5xl md:text-6xl font-extrabold leading-[1.05] text-[var(--navy)]">
            Eén partner voor je<br />
            <span className="text-[var(--brand-blue)]">complete groei</span>
          </h1>
          <p className="mt-6 max-w-lg text-base text-slate-500 leading-relaxed">
            Van strategie tot uitvoering: wij combineren marketing, advertising, SEO, webdesign en
            data om meer leads, meer omzet en meetbaar resultaat te realiseren.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-strong)] text-white font-semibold px-6 py-3.5 shadow-lg shadow-blue-900/20">
              Gratis Adviesgesprek <ArrowRight className="size-4" />
            </Link>
            <Link to="/cases" className="inline-flex items-center gap-2 rounded-full bg-white border border-[var(--brand-blue)]/30 text-[var(--brand-blue)] font-semibold px-6 py-3.5 hover:bg-[var(--brand-blue)]/5">
              Bekijk onze cases
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600">
            {["Geen vaste contracten", "Persoonlijke specialist", "Resultaatgericht"].map(t => (
              <span key={t} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[var(--brand-blue)]" />{t}
              </span>
            ))}
          </div>
        </div>
        <div className="relative"><HeroDashboard /></div>
      </div>
    </section>
  );
}

const services = [
  { icon: Target, title: "Marketing Strategie", desc: "Een schaalbare groeistrategie afgestemd op jouw doelgroep, doelen en concurrentie.", to: "/diensten/marketing-strategie" },
  { icon: Megaphone, title: "Paid Advertising", desc: "Performance campagnes die meetbaar leads en omzet opleveren — op elk relevant kanaal.", to: "/diensten/paid-advertising" },
  { icon: TrendingUp, title: "Google Ads", desc: "Specialistisch Google Ads beheer met scherpe tracking, smart bidding en remarketing.", to: "/diensten/google-ads" },
  { icon: Search, title: "SEO", desc: "Duurzame organische groei via technische SEO, contentstrategie en autoriteitsopbouw.", to: "/diensten/seo" },
  { icon: Share2, title: "Social Media Marketing", desc: "Paid social, content en remarketing op LinkedIn, Meta en TikTok.", to: "/diensten/social-media" },
  { icon: Monitor, title: "Webdesign", desc: "Premium websites die snel, mobiel en conversie-gericht zijn.", to: "/diensten/webdesign" },
  { icon: Filter, title: "CRO", desc: "Conversie-optimalisatie op basis van data, heatmaps en A/B-testen.", to: "/diensten/cro" },
  { icon: PieIcon, title: "Analytics & Rapportage", desc: "Heldere dashboards en rapportages zodat je altijd weet wat werkt — en wat niet.", to: "/diensten/analytics" },
];

function Services() {
  return (
    <section id="diensten" className="relative py-24 overflow-hidden" style={{ background: "var(--gradient-section-tint)" }}>
      <div className="pointer-events-none absolute right-0 top-0 size-[500px] rounded-full bg-[var(--brand-blue)]/8 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 size-[420px] rounded-full bg-indigo-500/8 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Alle diensten</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Ons complete aanbod</h2>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
            Strategie, campagnes, websites en optimalisatie. Alles onder één dak.
          </p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc, to }) => (
            <div key={title} className="group relative rounded-2xl bg-white ring-1 ring-slate-200/70 shadow-[var(--shadow-card)] p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] hover:ring-[var(--brand-blue)]/30 transition-all">
              <div className="size-12 rounded-full bg-[var(--brand-blue)] text-white flex items-center justify-center shadow-md shadow-blue-900/20">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 text-base font-bold text-[var(--navy)]">{title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              <Link to={to} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-blue)] hover:gap-2 transition-all">
                Meer informatie <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const results = [
  { icon: TrendingUp, value: "+173%", label: "Meer conversies", sub: "Gemiddelde stijging" },
  { icon: Euro, value: "-28%", label: "Kosten per lead", sub: "Gemiddelde daling" },
  { icon: ShoppingCart, value: "+42%", label: "Omzetgroei", sub: "Gemiddelde stijging" },
  { icon: PieIcon, value: "97%", label: "Klanttevredenheid", sub: "Onze klantenbeoordeling" },
];

function ResultsAndCTA() {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: "var(--gradient-navy)" }}>
      <div className="pointer-events-none absolute -right-40 -top-40 size-[600px] rounded-full bg-[var(--brand-blue)]/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-[520px] rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />

      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-20">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Resultaten die tellen</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Meer groei. Minder verspilling.</h2>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
            We helpen bedrijven dagelijks aan meer leads, hogere conversies en betere resultaten.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map(({ icon: Icon, value, label, sub }) => (
            <div key={label} className="rounded-2xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-6 text-center hover:bg-white/10 transition-colors">
              <div className="mx-auto size-12 rounded-full bg-[var(--brand-blue)] text-white flex items-center justify-center shadow-lg shadow-blue-900/40">
                <Icon className="size-5" />
              </div>
              <div className="mt-5 text-4xl font-extrabold">{value}</div>
              <div className="mt-2 text-sm font-semibold text-white">{label}</div>
              <div className="text-xs text-slate-400">{sub}</div>
            </div>
          ))}
        </div>

        {/* CTA panel inside navy section */}
        <div className="relative mt-16 rounded-3xl overflow-hidden shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-panel)" }}>
          <div className="absolute -right-24 -top-24 size-96 rounded-full bg-[var(--brand-blue)]/35 blur-3xl" />
          <div className="absolute -left-24 bottom-0 size-80 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />

          <div className="relative px-8 md:px-14 py-14 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold tracking-[0.2em] uppercase">
                <Calendar className="size-3.5 text-white" /> Klaar om te groeien?
              </div>
              <h3 className="mt-5 text-3xl md:text-4xl font-extrabold leading-tight">
                Klaar om jouw bedrijf<br />te laten groeien?
              </h3>
              <p className="mt-4 text-slate-200 max-w-lg">
                Plan een vrijblijvend adviesgesprek en ontdek waar jouw kansen liggen. Wij denken
                mee, jij beslist.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-200">
                {["Geen vaste contracten", "Transparant & eerlijk", "Altijd een specialist"].map(t => (
                  <span key={t} className="flex items-center gap-1.5"><Check className="size-4 text-white" />{t}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[var(--navy)] font-semibold px-7 py-4 shadow-lg shadow-blue-900/30 hover:bg-slate-100">
                Plan gratis adviesgesprek <ArrowRight className="size-4" />
              </Link>
              <Link to="/groei-scan" className="inline-flex items-center justify-center gap-2 rounded-full bg-white/0 border border-white/40 text-white font-semibold px-7 py-4 hover:bg-white/10">
                Vraag gratis Groei Scan aan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Logos() {
  const items = ["Voorbeeld Klant", "Voorbeeld Merk", "Jouw Bedrijf", "Succesvolle Case", "Voorbeeld Klant", "Voorbeeld Merk"];
  return (
    <section className="relative bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Van startups tot gevestigde merken</p>
          <h2 className="mt-3 text-2xl md:text-3xl font-extrabold text-[var(--navy)]">Deze bedrijven gingen je voor</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {items.map((label, i) => (
            <div key={i} className="flex items-center justify-center h-14 rounded-lg bg-slate-50 ring-1 ring-slate-100">
              <span className="text-slate-400 font-bold tracking-wider text-xs uppercase">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Services />
      <ResultsAndCTA />
      <Logos />
    </>
  );
}
