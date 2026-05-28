import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/utils";

export type BackButtonProps = {
  to?: string;
  label?: string;
  className?: string;
};

export function BackButton({
  to = "/diensten",
  label = "Terug naar diensten",
  className,
}: BackButtonProps) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-2.5 text-sm font-semibold text-[var(--navy)] shadow-[0_2px_10px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-200 ease-out",
        "hover:border-[var(--brand-blue)]/30 hover:bg-[var(--brand-blue)]/5 hover:text-[var(--brand-blue)]",
        "active:scale-[0.98]",
        className,
      )}
    >
      <ArrowLeft
        className="size-4 shrink-0 text-[var(--brand-blue)] transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
        aria-hidden
      />
      <span>{label}</span>
    </Link>
  );
}
