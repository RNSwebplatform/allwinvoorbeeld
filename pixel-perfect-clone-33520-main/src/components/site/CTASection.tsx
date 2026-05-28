import { Link } from "@tanstack/react-router";
import { Calendar, Check, ArrowRight } from "lucide-react";

export function CTASection({
  title = "Klaar om jouw bedrijf te laten groeien?",
  subtitle = "Plan een vrijblijvend adviesgesprek en ontdek waar jouw grootste groeikansen liggen.",
  primary = { to: "/contact", label: "Plan gratis adviesgesprek" },
  secondary,
}: {
  title?: string;
  subtitle?: string;
  primary?: { to: string; label: string };
  secondary?: { to: string; label: string };
}) {
  return (
    <section className="py-24" style={{ background: "var(--gradient-section-tint)" }}>

      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl text-white px-8 md:px-14 py-16 relative overflow-hidden shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-panel)" }}>
          <div className="absolute -right-24 -top-24 size-96 rounded-full bg-[var(--brand-blue)]/35 blur-3xl" />
          <div className="absolute -left-24 bottom-0 size-80 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold tracking-[0.2em] uppercase">
                <Calendar className="size-3.5 text-[var(--brand-blue)]" /> Gratis adviesgesprek
              </div>
              <h3 className="mt-5 text-3xl md:text-4xl font-extrabold leading-tight">{title}</h3>
              <p className="mt-4 text-slate-300 max-w-lg">{subtitle}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-200">
                {["Vrijblijvend gesprek", "Persoonlijk advies", "Direct toepasbare tips"].map(t => (
                  <span key={t} className="flex items-center gap-1.5"><Check className="size-4 text-[var(--brand-blue)]" />{t}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link to={primary.to} className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-strong)] text-white font-semibold px-7 py-4 shadow-lg shadow-blue-900/30">
                {primary.label} <ArrowRight className="size-4" />
              </Link>
              {secondary && (
                <Link to={secondary.to} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-4">
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
