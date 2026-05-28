import { CheckCircle2, Phone, Mail } from "lucide-react";

export function TopBar() {
  return (
    <div className="hidden md:block bg-[var(--navy)] text-white text-xs">
      <div className="mx-auto max-w-7xl px-6 h-10 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="flex items-center gap-2"><CheckCircle2 className="size-3.5 text-[var(--brand-blue)]" />Meer dan 15 jaar ervaring</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="size-3.5 text-[var(--brand-blue)]" />Transparant &amp; Eerlijk</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="size-3.5 text-[var(--brand-blue)]" />Meetbare Resultaten</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="tel:+31622340408" className="flex items-center gap-2 hover:text-[var(--brand-blue)]"><Phone className="size-3.5" /><span>+31 622 340 408</span></a>
          <a href="mailto:info@allwin-ads.nl" className="flex items-center gap-2 hover:text-[var(--brand-blue)]"><Mail className="size-3.5" /><span>info@allwin-ads.nl</span></a>
        </div>
      </div>
    </div>
  );
}
