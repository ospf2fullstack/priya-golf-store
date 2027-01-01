export function HeroArt() {
  return (
    <div
      className="relative h-full min-h-[320px] overflow-hidden rounded-[2rem] bg-navy lg:min-h-[520px]"
      role="img"
      aria-label="Illustrated junior golf scene with fairway, lotus, and Petite Pelican colors"
    >
      <svg viewBox="0 0 640 640" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7E7EF" />
            <stop offset="55%" stopColor="#F4D7C8" />
            <stop offset="100%" stopColor="#D7E8C8" />
          </linearGradient>
          <linearGradient id="fairway" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7FA36A" />
            <stop offset="100%" stopColor="#3F6B4A" />
          </linearGradient>
        </defs>
        <rect width="640" height="640" fill="url(#sky)" />
        <circle cx="500" cy="108" r="54" fill="#FFC107" opacity="0.85" />
        <path d="M0 250c80-40 150-20 230 8 90 32 150-18 230-8 70 8 120 36 180 28v362H0V250Z" fill="#8FB57A" />
        <path d="M0 330c90-30 170-8 250 18 100 32 170-20 250-6 60 10 100 28 140 22v276H0V330Z" fill="url(#fairway)" />
        <path d="M0 470c120-24 210 10 320 18 120 8 200-28 320-10v162H0V470Z" fill="#2F5A3C" />
        <ellipse cx="430" cy="455" rx="70" ry="18" fill="#E8D7A8" />
        <rect x="426" y="392" width="6" height="64" fill="#0A2540" />
        <path d="M432 392h28l-8 16h-20v-16Z" fill="#E91E63" />
        <g transform="translate(168 250)">
          <circle cx="46" cy="28" r="22" fill="#C6865A" />
          <path d="M24 30c4-22 40-24 46-2-8-4-16-2-22 4-8-8-16-8-24-2Z" fill="#1B1B1B" />
          <path d="M18 78c8-28 50-30 60 0v78H18V78Z" fill="#E91E63" />
          <path d="M22 156h18l-6 70H16l6-70Zm40 0h18l8 70H56l6-70Z" fill="#0A2540" />
          <path d="M78 92c28 10 46 34 52 62" stroke="#0A2540" strokeWidth="6" fill="none" />
          <path d="M128 150l18 10" stroke="#C9B8A0" strokeWidth="5" />
        </g>
        <g transform="translate(86 500)">
          <ellipse cx="0" cy="18" rx="34" ry="10" fill="#E91E63" opacity="0.35" />
          <path fill="#C2185B" d="M0 20c-6-16-6-30 0-40 6 10 6 24 0 40Z" />
          <path fill="#E91E63" d="M0 20c-16-10-24-22-26-36 14 4 22 14 26 36Z" />
          <path fill="#E91E63" d="M0 20c16-10 24-22 26-36-14 4-22 14-26 36Z" />
        </g>
        <circle cx="318" cy="508" r="10" fill="#FAF7F2" />
        <circle cx="315" cy="505" r="1.4" fill="#D5CFC4" />
        <circle cx="321" cy="506" r="1.4" fill="#D5CFC4" />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/35 to-transparent p-5">
        <p className="font-sans text-xs font-semibold tracking-[0.22em] text-cream">
          SOUTH LOUISIANA · JUNIOR GIRLS GOLF
        </p>
      </div>
    </div>
  );
}
