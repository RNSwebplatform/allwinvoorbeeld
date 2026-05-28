import { memo, type ReactNode } from "react";

/**
 * Shared premium frame used for hero mockups across alle dienstpagina's.
 * Geeft één consistente uitstraling (rounded, shadow, ring, glow) en
 * voorkomt dat elke pagina z'n eigen wrapper-styling dupliceert.
 * Memo zorgt dat de statische SVG/DOM-mockups niet onnodig hertekenen.
 */
function MockupFrameBase({
  children,
  className = "",
  padding = "p-6",
  glow = true,
}: {
  children: ReactNode;
  className?: string;
  padding?: string;
  glow?: boolean;
}) {
  return (
    <div className="relative">
      {glow && (
        <>
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[var(--brand-blue)]/10 blur-3xl opacity-60" aria-hidden />
          <div className="pointer-events-none absolute -top-8 -right-8 -z-10 size-40 rounded-full bg-indigo-500/15 blur-3xl" aria-hidden />
        </>
      )}
      <div
        className={`relative overflow-hidden rounded-3xl bg-white ring-1 ring-slate-100 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.18)] ${padding} ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export const MockupFrame = memo(MockupFrameBase);
