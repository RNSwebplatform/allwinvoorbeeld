import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

import { NavLink } from "./NavLink";

const services = [
  { to: "/diensten/marketing-strategie", label: "Marketing Strategie" },
  { to: "/diensten/paid-advertising", label: "Paid Advertising" },
  { to: "/diensten/google-ads", label: "Google Ads" },
  { to: "/diensten/seo", label: "SEO" },
  { to: "/diensten/social-media", label: "Social Media" },
  { to: "/diensten/webdesign", label: "Webdesign" },
  { to: "/diensten/cro", label: "CRO" },
  { to: "/diensten/analytics", label: "Analytics & Rapportage" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const closeMobile = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        <NavLink to="/" className="flex flex-col leading-none">
          <span className="text-2xl font-black tracking-tight text-[var(--navy)]">ALL WIN</span>
          <span className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)]">ADVERTISING</span>
        </NavLink>
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-[var(--navy)]">
          <div className="relative group">
            <NavLink to="/diensten" className="flex items-center gap-1 hover:text-[var(--brand-blue)]">
              Diensten <ChevronDown className="size-3.5" />
            </NavLink>
            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <div className="w-64 rounded-2xl bg-white shadow-[0_20px_60px_rgba(15,23,42,0.12)] ring-1 ring-slate-100 p-2">
                {services.map((s) => (
                  <NavLink
                    key={s.to}
                    to={s.to}
                    className="block px-4 py-2.5 text-sm rounded-lg hover:bg-[var(--brand-blue)]/5 hover:text-[var(--brand-blue)]"
                  >
                    {s.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          <NavLink to="/cases" className="hover:text-[var(--brand-blue)]">
            Cases
          </NavLink>
          <NavLink to="/groei-scan" className="hover:text-[var(--brand-blue)]">
            Gratis Groei Scan
          </NavLink>
          <NavLink to="/over-ons" className="hover:text-[var(--brand-blue)]">
            Over ons
          </NavLink>
          <NavLink to="/contact" className="hover:text-[var(--brand-blue)]">
            Contact
          </NavLink>
        </nav>
        <NavLink
          to="/contact"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] hover:bg-[var(--brand-blue-strong)] text-white text-sm font-semibold px-5 py-3 shadow-sm transition-colors"
        >
          Gratis Adviesgesprek <ArrowRight className="size-4" />
        </NavLink>
        <button onClick={() => setOpen(!open)} className="lg:hidden text-[var(--navy)]" aria-label="Menu">
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border/60 bg-white">
          <div className="px-6 py-4 flex flex-col gap-1 text-sm font-semibold text-[var(--navy)]">
            <NavLink to="/diensten" onAfterClick={closeMobile} className="py-2">
              Diensten
            </NavLink>
            {services.map((s) => (
              <NavLink
                key={s.to}
                to={s.to}
                onAfterClick={closeMobile}
                className="py-1.5 pl-4 text-slate-600 font-medium"
              >
                {s.label}
              </NavLink>
            ))}
            <NavLink to="/cases" onAfterClick={closeMobile} className="py-2">
              Cases
            </NavLink>
            <NavLink to="/groei-scan" onAfterClick={closeMobile} className="py-2">
              Gratis Groei Scan
            </NavLink>
            <NavLink to="/over-ons" onAfterClick={closeMobile} className="py-2">
              Over ons
            </NavLink>
            <NavLink to="/contact" onAfterClick={closeMobile} className="py-2">
              Contact
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
