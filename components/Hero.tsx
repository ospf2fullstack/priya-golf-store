import { HeroArt } from "@/components/HeroArt";

const badges = [
  { label: "Performance Fabrics", icon: "leaf" },
  { label: "UPF 50+ Protection", icon: "shield" },
  { label: "Made for Movement", icon: "heart" },
];

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-6 lg:py-16">
      <div>
        <p className="text-xs font-semibold tracking-[0.28em] text-pink uppercase">
          Confidence. Style. Swing.
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.08] text-navy sm:text-5xl lg:text-6xl">
          Golf Style
          <br />
          Made for Her
          <span className="ml-2 inline-block align-middle text-pink" aria-hidden="true">
            ♡
          </span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg">
          Premium performance wear for junior girls who play with confidence.
          Golf clothes that tell your story.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href="#new-arrivals"
            className="inline-flex h-12 items-center justify-center rounded-md bg-pink px-6 text-sm font-semibold tracking-[0.12em] text-white uppercase transition hover:bg-[#d01758]"
          >
            Shop New Arrivals
          </a>
          <a
            href="#apparel"
            className="inline-flex h-12 items-center justify-center rounded-md border border-navy/20 bg-white px-6 text-sm font-semibold tracking-[0.12em] text-navy uppercase transition hover:border-navy"
          >
            Explore Collection →
          </a>
        </div>
        <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
          {badges.map((badge) => (
            <li key={badge.label} className="flex items-center gap-2 text-sm text-navy">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pink/10 text-pink">
                {badge.icon === "leaf" ? <LeafIcon /> : null}
                {badge.icon === "shield" ? <ShieldIcon /> : null}
                {badge.icon === "heart" ? <HeartMini /> : null}
              </span>
              {badge.label}
            </li>
          ))}
        </ul>
      </div>
      <HeroArt />
    </section>
  );
}

function LeafIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19c8-1 13-7 14-14-8 1-14 6-14 14Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 16c2-3 5-6 9-8" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3 5 6v6c0 4.4 2.8 7.4 7 9 4.2-1.6 7-4.6 7-9V6l-7-3Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function HeartMini() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 19s-6.5-4.1-8.4-7.4C2 9.2 3.2 6 6.4 6c1.8 0 3.1 1 3.6 2.2C10.5 7 11.8 6 13.6 6c3.2 0 4.4 3.2 2.8 5.6C18.5 14.9 12 19 12 19Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}
