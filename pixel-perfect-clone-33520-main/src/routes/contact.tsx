import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, ArrowRight, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Allwin Advertising" },
      { name: "description", content: "Plan een vrijblijvend adviesgesprek of stuur ons een bericht. We reageren binnen 1 werkdag." },
      { property: "og:title", content: "Contact — Allwin Advertising" },
      { property: "og:description", content: "Plan een gratis adviesgesprek met een specialist." },
    ],
  }),
  component: Page,
});

function Page() {
  const [sent, setSent] = useState(false);
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="absolute right-0 top-20 size-[520px] rounded-full bg-[var(--brand-blue)]/5 -z-0" />
      <div className="mx-auto max-w-7xl px-6 py-20 grid lg:grid-cols-2 gap-14 items-start relative">
        <div>
          <span className="inline-block rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] text-[11px] font-bold tracking-[0.2em] px-4 py-1.5 uppercase">
            Contact
          </span>
          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold leading-[1.05] text-[var(--navy)]">
            Plan een <span className="text-[var(--brand-blue)]">gratis adviesgesprek</span>
          </h1>
          <p className="mt-6 max-w-lg text-base text-slate-500 leading-relaxed">
            Binnen 30 minuten weet je waar je staat, wat de grootste groeikansen zijn en of we
            een match zijn. Vrijblijvend en zonder verkoop-praat.
          </p>

          <div className="mt-8 space-y-3">
            <ContactRow icon={Phone} title="Bel direct" value="+31 622 340 408" href="tel:+31622340408" />
            <ContactRow icon={Mail} title="E-mail" value="info@allwin-ads.nl" href="mailto:info@allwin-ads.nl" />
            <ContactRow icon={MapPin} title="Locatie" value="Kerkdriel, Nederland" />
            <ContactRow icon={Clock} title="Bereikbaarheid" value="Ma t/m vr • 09:00 – 18:00" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {["15+ jaar ervaring","Geen vaste contracten","Persoonlijke specialist","Snel bereikbaar"].map(t => (
              <span key={t} className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle2 className="size-4 text-[var(--brand-blue)]" />{t}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white ring-1 ring-slate-100 shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-8">
          <h2 className="text-xl font-bold text-[var(--navy)]">Stuur ons een bericht</h2>
          <p className="text-sm text-slate-500 mt-1">We reageren binnen 1 werkdag.</p>
          {sent ? (
            <div className="mt-6 rounded-2xl bg-emerald-50 text-emerald-800 p-6 text-sm">
              Bedankt voor je bericht! We nemen binnen 1 werkdag contact op.
            </div>
          ) : (
            <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Naam" name="name" required />
                <Field label="Bedrijf" name="company" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="E-mail" name="email" type="email" required />
                <Field label="Telefoon" name="phone" type="tel" />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--navy)]">Onderwerp</label>
                <select name="subject" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/30">
                  <option>Gratis adviesgesprek</option>
                  <option>Google Ads</option>
                  <option>SEO</option>
                  <option>Webdesign</option>
                  <option>Social media</option>
                  <option>Overig</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--navy)]">Bericht</label>
                <textarea name="message" rows={5} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/30 focus:border-[var(--brand-blue)]" required />
              </div>
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-strong)] text-white font-semibold px-6 py-3.5">
                Verstuur bericht <ArrowRight className="size-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, title, value, href }: { icon: typeof Phone; title: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl bg-white ring-1 ring-slate-100 p-4 hover:ring-[var(--brand-blue)]/30 transition-colors">
      <div className="size-11 rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] flex items-center justify-center"><Icon className="size-5" /></div>
      <div>
        <div className="text-xs text-slate-500">{title}</div>
        <div className="text-sm font-bold text-[var(--navy)]">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-semibold text-[var(--navy)]">{label}{required && <span className="text-[var(--brand-blue)]"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]/30 focus:border-[var(--brand-blue)]" />
    </div>
  );
}
