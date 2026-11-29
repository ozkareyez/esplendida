export function SatinRibbon() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 320 200"
        className="absolute -left-4 -top-4 h-40 w-64 drop-shadow-[0_5px_10px_rgba(43,43,43,0.3)] sm:-left-2 sm:-top-2 sm:h-56 sm:w-96"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="satin-ribbon-shine" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#7d521b" />
            <stop offset="18%" stopColor="#d9b063" />
            <stop offset="38%" stopColor="#fff4d2" />
            <stop offset="54%" stopColor="#edcf85" />
            <stop offset="76%" stopColor="#b8863b" />
            <stop offset="100%" stopColor="#6f4716" />
          </linearGradient>
        </defs>
        <path d="M-20 160 L250 -20 L268 2 L2 182 Z" fill="url(#satin-ribbon-shine)" />
        <path d="M-12 154 L252 -14" stroke="rgba(255,255,255,0.55)" strokeWidth="2.5" />
        <path d="M4 170 L260 -6" stroke="rgba(90,55,15,0.25)" strokeWidth="2" />
      </svg>

      <div className="absolute left-[112px] top-[56px] hidden rotate-[8deg] sm:block">
        <div className="mx-auto h-6 w-px bg-accent/70" />
        <div className="rounded-md border border-accent/50 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-primary-deep shadow-[0_4px_12px_rgba(43,43,43,0.2)]">
          Para ti
        </div>
      </div>
    </div>
  );
}
