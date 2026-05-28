import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Globe, Share2, AtSign } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative text-slate-300 overflow-hidden" style={{ background: "var(--gradient-navy)" }}>
      <div className="pointer-events-none absolute -top-32 left-1/4 size-[480px] rounded-full bg-[var(--brand-blue)]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 size-[420px] rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 grid gap-10 md:grid-cols-2 lg:grid-cols-5">

        <div className="lg:col-span-2">
          <div className="flex flex-col leading-none">
            <span className="text-2xl font-black text-white">ALL WIN</span>
            <span className="text-[11px] font-bold tracking-[0.25em] text-[var(--brand-blue)]">ADVERTISING</span>
          </div>
          <p className="mt-5 text-sm text-slate-400 max-w-sm leading-relaxed">
            Full-service digital marketing growth agency. Wij helpen ambitieuze bedrijven groeien met
            strategie, campagnes, SEO en websites die meetbaar resultaat opleveren.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { I: Globe, label: "LinkedIn" },
              { I: Share2, label: "Instagram" },
              { I: AtSign, label: "Facebook" },
            ].map(({ I, label }) => (
              <a key={label} href="#" aria-label={label} className="size-9 rounded-full bg-white/5 hover:bg-[var(--brand-blue)] flex items-center justify-center transition-colors">
                <I className="size-4 text-white" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm">Diensten</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/diensten/marketing-strategie","Marketing Strategie"],
              ["/diensten/paid-advertising","Paid Advertising"],
              ["/diensten/google-ads","Google Ads"],
              ["/diensten/seo","SEO"],
              ["/diensten/social-media","Social Media"],
              ["/diensten/webdesign","Webdesign"],
              ["/diensten/cro","CRO"],
            ].map(([to, l]) => (
              <li key={to}><Link to={to} className="hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm">Bedrijf</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/over-ons" className="hover:text-white">Over ons</Link></li>
            <li><Link to="/cases" className="hover:text-white">Cases</Link></li>
            <li><Link to="/groei-scan" className="hover:text-white">Gratis Groei Scan</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin className="size-4 mt-0.5 text-[var(--brand-blue)]" />Kerkdriel, Nederland</li>
            <li><a href="tel:+31622340408" className="flex items-center gap-2 hover:text-white"><Phone className="size-4 text-[var(--brand-blue)]" />+31 622 340 408</a></li>
            <li><a href="mailto:info@allwin-ads.nl" className="flex items-center gap-2 hover:text-white"><Mail className="size-4 text-[var(--brand-blue)]" />info@allwin-ads.nl</a></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {year} Allwin Advertising. Alle rechten voorbehouden.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Cookies</a>
            <a href="#" className="hover:text-white">Algemene voorwaarden</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
