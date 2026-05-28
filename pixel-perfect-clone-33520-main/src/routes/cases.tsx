import { createFileRoute, Link } from "@tanstack/react-router";
import { TrendingUp, Users, DollarSign, Crosshair, BarChart3, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/cases")({
  head: () => ({
    meta: [
      { title: "Cases & Resultaten — Allwin Advertising" },
      { name: "description", content: "Echte resultaten van echte klanten. Meer leads, lagere kosten en hogere omzet via slimme marketing." },
      { property: "og:title", content: "Cases & Resultaten — Allwin Advertising" },
      { property: "og:description", content: "Klantcases met meetbare groei in leads, omzet en ROAS." },
    ],
  }),
  component: Page,
});

const cases = [
  { client: "B2B SaaS scale-up", industry: "Software", metrics: [["+173%", "Meer SQL's"], ["-32%", "Lagere CPA"], ["6 mnd", "Doorlooptijd"]], summary: "Volledig funnel-redesign en LinkedIn + Google Ads aanpak die de pipeline verdrievoudigde.", color: "from-blue-500 to-indigo-600" },
  { client: "E-commerce merk", industry: "Retail", metrics: [["+320%", "ROAS"], ["+42%", "Omzet"], ["4 mnd", "Doorlooptijd"]], summary: "Performance Max, feed-optimalisatie en CRO leverden recordmaanden op.", color: "from-emerald-500 to-teal-600" },
  { client: "Lokale dienstverlener", industry: "Services", metrics: [["+210%", "Leads"], ["-28%", "Kosten per lead"], ["3 mnd", "Doorlooptijd"]], summary: "Local SEO + Google Ads combinatie zorgde voor consistente lead flow.", color: "from-fuchsia-500 to-pink-600" },
  { client: "Industriële groothandel", industry: "B2B", metrics: [["+450%", "Organisch verkeer"], ["+78%", "Leads"], ["9 mnd", "Doorlooptijd"]], summary: "Technische SEO en contentstrategie die de B2B-pijplijn structureel vulden.", color: "from-amber-500 to-orange-600" },
];

const stats = [
  { icon: Users, value: "+173%", label: "Meer conversies", color: "text-blue-400 bg-blue-400/10" },
  { icon: DollarSign, value: "+42%", label: "Omzetgroei", color: "text-emerald-400 bg-emerald-400/10" },
  { icon: Crosshair, value: "-28%", label: "Lagere CPL", color: "text-fuchsia-400 bg-fuchsia-400/10" },
  { icon: BarChart3, value: "+320%", label: "ROAS", color: "text-amber-400 bg-amber-400/10" },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Cases & resultaten"
        title={<>Echte cijfers van <span className="text-[var(--brand-blue)]">echte klanten</span></>}
        description="Een greep uit projecten waar wij meetbare groei realiseerden. Van scale-ups tot lokale dienstverleners."
        bullets={["Transparante metrics", "Volledige aanpak", "Geen vaste contracten"]}
        visual={
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ icon: Icon, value, label, color }) => (
              <div key={label} className="rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] ring-1 ring-slate-100 p-5">
                <div className={`size-10 rounded-full ${color} flex items-center justify-center`}>
                  <Icon className="size-5" />
                </div>
                <div className="mt-3 text-2xl font-extrabold text-[var(--navy)]">{value}</div>
                <div className="text-xs text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        }
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-6">
          {cases.map((c) => (
            <article key={c.client} className="rounded-3xl bg-white ring-1 ring-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.05)] overflow-hidden">
              <div className={`h-40 bg-gradient-to-br ${c.color} relative`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_60%)]" />
                <div className="relative p-6 text-white">
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase opacity-80">{c.industry}</p>
                  <h3 className="mt-1 text-2xl font-extrabold">{c.client}</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4">
                  {c.metrics.map(([v, l]) => (
                    <div key={l}>
                      <div className="text-2xl font-extrabold text-[var(--navy)]">{v}</div>
                      <div className="text-xs text-slate-500">{l}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm text-slate-600 leading-relaxed">{c.summary}</p>
                <Link to="/contact" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand-blue)]">
                  Bespreek jouw case <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Resultaten gemiddeld</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Groei die je kunt meten</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="rounded-2xl bg-white ring-1 ring-slate-100 p-6">
                <div className="size-12 rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] flex items-center justify-center"><Icon className="size-5" /></div>
                <div className="mt-4 text-3xl font-extrabold text-[var(--navy)]">{value}</div>
                <div className="text-sm text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Wordt jouw bedrijf onze volgende case?"
        secondary={{ to: "/groei-scan", label: "Vraag gratis groei scan aan" }}
      />
    </>
  );
}
