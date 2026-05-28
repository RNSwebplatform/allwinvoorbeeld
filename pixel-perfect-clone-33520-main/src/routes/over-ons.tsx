import { createFileRoute } from "@tanstack/react-router";
import { Award, Users, Heart, Target, TrendingUp, Handshake } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/over-ons")({
  head: () => ({
    meta: [
      { title: "Over Allwin Advertising — Jouw partner in groei" },
      { name: "description", content: "Een team van specialisten met 15+ jaar ervaring in marketing, advertising en conversie. Persoonlijk, transparant en altijd op resultaat." },
      { property: "og:title", content: "Over ons — Allwin Advertising" },
      { property: "og:description", content: "Persoonlijk, transparant en resultaatgericht. Dit is Allwin Advertising." },
    ],
  }),
  component: Page,
});

const values = [
  { icon: Target, title: "Resultaat boven alles", desc: "We sturen op metrics die er écht toe doen: leads, omzet en marge." },
  { icon: Heart, title: "Persoonlijk", desc: "Geen accountmanager-laag, maar directe lijn met je specialist." },
  { icon: Handshake, title: "Transparant", desc: "Eerlijke rapportage, geen verstopte cijfers. Wat werkt, en wat niet." },
  { icon: TrendingUp, title: "Lange termijn", desc: "We bouwen aan groei die blijft staan, niet aan quick wins voor de show." },
  { icon: Users, title: "Een team", desc: "We werken als verlengstuk van jouw marketingteam — niet als externe partij." },
  { icon: Award, title: "Specialistische diepte", desc: "Specialisten per discipline in plaats van een 'doe-alles' jack-of-all-trades." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Over ons"
        title={<>Jouw partner in <span className="text-[var(--brand-blue)]">duurzame groei</span></>}
        description="Allwin Advertising is een full-service digital marketing growth agency uit Kerkdriel. Met 15+ jaar ervaring helpen wij ambitieuze bedrijven groeien met strategie, campagnes en conversie."
        bullets={["15+ jaar ervaring", "Persoonlijke specialist", "Transparant & eerlijk"]}
        visual={
          <div className="grid grid-cols-2 gap-4">
            {[
              ["150+", "Klanten geholpen"],
              ["15+", "Jaar ervaring"],
              ["€20M+", "Beheerd ad-budget"],
              ["4.9★", "Klantbeoordeling"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] ring-1 ring-slate-100 p-5">
                <div className="text-3xl font-extrabold text-[var(--navy)]">{v}</div>
                <div className="text-sm text-slate-500">{l}</div>
              </div>
            ))}
          </div>
        }
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Ons verhaal</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Marketing zonder ruis</h2>
            <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
              <p>Allwin Advertising is opgericht vanuit één overtuiging: marketing moet meetbaar zijn. Te veel bureaus verkopen activiteit in plaats van resultaat. Wij doen het anders.</p>
              <p>We werken met een klein, vast team van specialisten. Geen accountmanagers die je doorverbinden — je hebt direct contact met de mensen die aan je campagnes werken. Korte lijnen, eerlijke gesprekken en beslissingen op basis van data.</p>
              <p>Voor ons is groei geen project van een paar maanden, maar een proces. Daarom werken we zonder vaste contracten: als wij geen waarde leveren, ben je vrij. Dat houdt ons scherp.</p>
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)] uppercase">Onze waarden</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy)]">Waar wij in geloven</h2>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-2xl bg-white ring-1 ring-slate-100 p-5">
                  <div className="size-10 rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] flex items-center justify-center"><Icon className="size-5" /></div>
                  <h3 className="mt-3 text-sm font-bold text-[var(--navy)]">{title}</h3>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Zin om kennis te maken?" subtitle="In een vrijblijvend gesprek leren we elkaar kennen en kijken we waar wij waarde voor jouw bedrijf kunnen leveren." />
    </>
  );
}
