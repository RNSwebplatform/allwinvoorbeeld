import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Megaphone, Search, Share2, Monitor, MousePointerClick, BarChart3, Sparkles, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { MoreLink } from "@/components/site/ServicePage";

export const Route = createFileRoute("/diensten/")({
  head: () => ({
    meta: [
      { title: "Diensten — Allwin Advertising" },
      { name: "description", content: "Strategie, paid advertising, SEO, websites en CRO. Eén partner voor jouw complete digitale groei." },
      { property: "og:title", content: "Onze Diensten — Allwin Advertising" },
      { property: "og:description", content: "Een complete groei-aanpak: strategie, campagnes, SEO en websites die converteren." },
    ],
  }),
  component: Page,
});

const services = [
  { icon: Target, title: "Marketing Strategie", desc: "Een schaalbare groeistrategie afgestemd op jouw doelgroep, doelen en concurrentie.", to: "/diensten/marketing-strategie" },
  { icon: Megaphone, title: "Paid Advertising", desc: "Performance campagnes die meetbaar leads en omzet opleveren — op elk relevant kanaal.", to: "/diensten/paid-advertising" },
  { icon: Sparkles, title: "Google Ads", desc: "Specialistisch Google Ads beheer met scherpe tracking, smart bidding en remarketing.", to: "/diensten/google-ads" },
  { icon: Search, title: "SEO", desc: "Duurzame organische groei via technische SEO, contentstrategie en autoriteitsopbouw.", to: "/diensten/seo" },
  { icon: Share2, title: "Social Media Marketing", desc: "Paid social, content en remarketing op LinkedIn, Meta en TikTok.", to: "/diensten/social-media" },
  { icon: Monitor, title: "Webdesign", desc: "Premium websites die snel, mobiel en conversie-gericht zijn.", to: "/diensten/webdesign" },
  { icon: MousePointerClick, title: "CRO", desc: "Conversie-optimalisatie op basis van data, heatmaps en A/B-testen.", to: "/diensten/cro" },
  { icon: BarChart3, title: "Analytics & Rapportage", desc: "Heldere dashboards en rapportages zodat je altijd weet wat werkt — en wat niet.", to: "/diensten/analytics" },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Onze diensten"
        title={<>Eén partner voor je <span className="text-[var(--brand-blue)]">complete groei</span></>}
        description="Van strategie tot uitvoering. Wij combineren marketing, advertising, SEO, websites en CRO tot één integrale aanpak die meetbaar resultaat oplevert."
        bullets={["Strategisch & doelgericht", "Transparante rapportage", "Geen vaste contracten"]}
        visual={
          <div>
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase mb-4">Populaire diensten</p>
            <div className="grid grid-cols-2 gap-4">
              {services.slice(0,4).map(({ icon: Icon, title, to }) => (
                <Link key={title} to={to} className="group rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] ring-1 ring-slate-100 p-5 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(15,23,42,0.10)] transition-all">
                  <div className="size-10 rounded-full bg-[var(--brand-blue)] text-white flex items-center justify-center"><Icon className="size-5" /></div>
                  <div className="mt-3 text-sm font-bold text-[var(--navy)] group-hover:text-[var(--brand-blue)] transition-colors">{title}</div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--brand-blue)] opacity-0 group-hover:opacity-100 group-hover:gap-1.5 transition-all">
                    Bekijk <ArrowRight className="size-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        }
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Alle diensten</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Ons complete aanbod</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(({ icon: Icon, title, desc, to }) => (
              <Link key={title} to={to} className="group rounded-2xl bg-white ring-1 ring-slate-100 shadow-[0_4px_20px_rgba(15,23,42,0.04)] p-6 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition-all">
                <div className="size-12 rounded-full bg-[var(--brand-blue)] text-white flex items-center justify-center">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[var(--navy)]">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-blue)] group-hover:gap-2 transition-all">
                  Meer informatie <ArrowRight className="size-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection secondary={{ to: "/groei-scan", label: "Vraag gratis groei scan aan" }} />
    </>
  );
}
