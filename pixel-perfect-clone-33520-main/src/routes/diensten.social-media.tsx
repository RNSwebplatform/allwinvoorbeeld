import { createFileRoute } from "@tanstack/react-router";
import { Heart, MessageCircle, Share2, Bookmark, Play, X, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/diensten/social-media")({
  head: () => ({
    meta: [
      { title: "Social Media Marketing | Bereik & leadgen — Allwin Advertising" },
      { name: "description", content: "Paid social op LinkedIn, Meta en TikTok. Creative-first campagnes voor leadgeneratie, awareness en remarketing met meetbare pipeline-bijdrage." },
      { property: "og:title", content: "Social Media Marketing — Allwin Advertising" },
      { property: "og:description", content: "Scroll-stopping creatives en funnel-campagnes die merk én pipeline laten groeien." },
    ],
  }),
  component: Page,
});

function SocialFeed() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-2xl bg-white ring-1 ring-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.06)] overflow-hidden">
        <div className="px-3 py-2 flex items-center gap-2 border-b border-slate-50">
          <div className="size-7 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400" />
          <div className="text-xs font-semibold text-[var(--navy)]">@allwin.advertising</div>
        </div>
        <div className="aspect-square bg-gradient-to-br from-[var(--brand-blue)] to-indigo-700 relative flex items-center justify-center">
          <div className="text-white font-extrabold text-2xl text-center px-4 leading-tight">+173%<br/><span className="text-xs font-medium opacity-80">meer conversies</span></div>
          <div className="absolute top-2 right-2 rounded-full bg-black/40 backdrop-blur text-white text-[10px] px-2 py-0.5">SPONSORED</div>
        </div>
        <div className="px-3 py-2 flex items-center gap-3 text-slate-500">
          <Heart className="size-4" /><MessageCircle className="size-4" /><Share2 className="size-4" /><Bookmark className="size-4 ml-auto" />
        </div>
      </div>
      <div className="rounded-2xl bg-[#0a66c2] text-white p-4 ring-1 ring-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full bg-white/20" />
          <div>
            <div className="text-xs font-bold">Allwin Advertising</div>
            <div className="text-[10px] opacity-70">Sponsored · 3d</div>
          </div>
        </div>
        <div className="mt-3 text-xs leading-relaxed">Schaal je B2B pipeline met scherp gerichte LinkedIn lead gen — zonder vaste contracten.</div>
        <div className="mt-3 rounded-lg bg-white/10 p-3 text-[11px]">
          <div className="font-bold">Vraag de gratis Groei Scan aan →</div>
          <div className="opacity-70 mt-0.5">allwin-advertising.nl</div>
        </div>
      </div>
      <div className="rounded-2xl bg-black text-white p-3 ring-1 ring-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.06)] aspect-[3/4] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-600/30 via-transparent to-black/60" />
        <div className="absolute top-3 right-3 rounded-full bg-white/20 backdrop-blur size-10 flex items-center justify-center"><Play className="size-4 fill-white" /></div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="text-[10px] opacity-70">@allwin_advertising</div>
          <div className="text-xs font-bold leading-tight mt-1">3 marketing fails die je MOET fixen 🚨</div>
        </div>
      </div>
      <div className="rounded-2xl bg-white ring-1 ring-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.06)] p-4">
        <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Engagement deze week</div>
        <div className="mt-2 text-3xl font-extrabold text-[var(--navy)]">+312%</div>
        <div className="mt-1 text-xs text-emerald-500 font-semibold">vs. vorige week</div>
        <div className="mt-4 flex items-end gap-1 h-12">
          {[18,32,28,42,38,52,68].map((h,i)=>(
            <div key={i} className="flex-1 rounded-t bg-[var(--brand-blue)]" style={{height:`${h}%`}} />
          ))}
        </div>
      </div>
    </div>
  );
}

const problems = [
  "Organisch bereik daalt al jaren — alleen posten werkt niet meer",
  "Geen heldere boodschap per platform en doelgroep",
  "Creatives die niet opvallen in een drukke feed",
  "Geen funnel — alles wordt op koud publiek gegooid",
  "Geen idee welke post écht leads oplevert",
];

const platforms = [
  { name: "LinkedIn", best: "B2B leadgen", desc: "Functietitels, accounts en industrie-targeting voor kwalitatieve B2B-leads.", tag: "B2B" },
  { name: "Meta (FB & IG)", best: "Brede consument", desc: "Lead gen, e-commerce en awareness met lookalikes en interest targeting.", tag: "B2C" },
  { name: "TikTok", best: "Cultureel relevante merken", desc: "Korte video's, trends en creator collabs voor jongere doelgroepen.", tag: "Creator" },
  { name: "YouTube", best: "Awareness & consideration", desc: "Video campagnes met sterke targeting en lange watch time.", tag: "Video" },
];

const results = [
  { v: "−45%", l: "CPL", s: "Op LinkedIn lead gen" },
  { v: "+220%", l: "Engagement", s: "Met creative-first aanpak" },
  { v: "4.1x", l: "ROAS", s: "Op Meta e-commerce" },
  { v: "+85%", l: "Pipeline", s: "Bijdrage aan B2B pipeline" },
];

const faqs = [
  { q: "Welk platform past bij ons?", a: "LinkedIn voor B2B, Meta voor brede consumentenbereik, TikTok voor jongere doelgroepen en cultureel relevante merken." },
  { q: "Produceren jullie de creatives?", a: "Ja. In-house creatives produceren statics, motion graphics en video — of we werken samen met jouw bestaande huisstijl." },
  { q: "Wat is een goed startbudget?", a: "Vanaf €1.500 mediabudget per maand per kanaal kunnen we betrouwbaar testen en optimaliseren." },
  { q: "Doen jullie ook organische content?", a: "Ja. We combineren paid hefboom met organische content strategie om het maximale uit elk platform te halen." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Social Media Marketing"
        title={<>Bereik je doelgroep waar zij <span className="text-[var(--brand-blue)]">dagelijks scrollen</span></>}
        description="Paid social op LinkedIn, Meta en TikTok. Scroll-stopping creatives, funnel-campagnes en remarketing die merk én pipeline laten groeien."
        bullets={["Creative-first", "Funnel & remarketing", "Pipeline meetbaar"]}
        primaryCta={{ to: "/contact", label: "Plan social strategie call" }}
        visual={<SocialFeed />}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Waarom social stokt</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Posten is niet hetzelfde als bereiken</h2>
            <p className="mt-4 text-slate-500">Organisch bereik is bijna nul. Zonder paid hefboom en sterke creative blijft je content onzichtbaar — hoe goed je strategie ook is.</p>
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
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Platforms</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Het juiste kanaal voor jouw doelgroep</h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 gap-5">
            {platforms.map(p=>(
              <div key={p.name} className="rounded-3xl bg-gradient-to-br from-white to-slate-50 ring-1 ring-slate-100 p-7 hover:ring-[var(--brand-blue)]/30 transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-[var(--navy)]">{p.name}</h3>
                    <div className="mt-1 text-xs text-[var(--brand-blue)] font-bold tracking-wider uppercase">Best voor: {p.best}</div>
                  </div>
                  <span className="rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] text-[10px] font-bold px-2.5 py-1">{p.tag}</span>
                </div>
                <p className="mt-4 text-sm text-slate-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Creative productie</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Creative is de nieuwe targeting</h2>
              <p className="mt-4 text-slate-500 leading-relaxed">In een wereld van AI-bidding en gemerged audiences bepaalt creative bijna al je performance. Wij produceren wekelijks nieuwe variaties die we tegen elkaar testen.</p>
              <ul className="mt-6 space-y-3">
                {["Static creatives & carrousels", "Korte video & UGC-stijl", "Motion graphics & animatie", "Wekelijkse creative refresh", "A/B testen op hook & CTA"].map(p=>(
                  <li key={p} className="flex items-center gap-3 text-sm text-slate-700"><Check className="size-4 text-[var(--brand-blue)]" />{p}</li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                "from-fuchsia-500 to-rose-500",
                "from-amber-400 to-orange-500",
                "from-emerald-500 to-teal-500",
                "from-indigo-500 to-purple-600",
                "from-sky-500 to-blue-600",
                "from-slate-700 to-slate-900",
              ].map((g,i)=>(
                <div key={i} className={`aspect-[3/4] rounded-2xl bg-gradient-to-br ${g} flex items-center justify-center text-white font-extrabold text-xs shadow-lg`}>
                  v{i+1}
                </div>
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
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Bereik dat omzet wordt</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.map(k=>(
              <div key={k.l} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 backdrop-blur">
                <div className="text-4xl font-extrabold text-[var(--brand-blue)]">{k.v}</div>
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

      <CTASection title="Klaar om social om te zetten in pipeline?" subtitle="Plan een strategie call. We laten zien welke kanaal-creative combinatie het meeste oplevert." secondary={{ to: "/groei-scan", label: "Vraag groei scan aan" }} />
    </>
  );
}
