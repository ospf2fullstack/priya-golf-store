const values = [
  {
    title: "Free Shipping",
    detail: "On orders $75+",
    icon: "truck",
  },
  {
    title: "Easy Returns",
    detail: "30-day returns",
    icon: "refresh",
  },
  {
    title: "Quality Guaranteed",
    detail: "Premium performance",
    icon: "badge",
  },
  {
    title: "For Junior Girls",
    detail: "Designed to empower",
    icon: "heart",
  },
];

export function ValueStrip() {
  return (
    <section className="border-y border-navy/8 bg-white" aria-label="Store promises">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
        {values.map((value) => (
          <div key={value.title} className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-navy">
              {value.icon === "truck" ? <TruckIcon /> : null}
              {value.icon === "refresh" ? <RefreshIcon /> : null}
              {value.icon === "badge" ? <BadgeIcon /> : null}
              {value.icon === "heart" ? <HeartIcon /> : null}
            </span>
            <div>
              <p className="text-sm font-semibold text-navy">{value.title}</p>
              <p className="text-sm text-muted">{value.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TruckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 7h11v8H3V7Zm11 3h4l3 3v2h-7v-5Z" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="7" cy="17.5" r="1.5" fill="currentColor" />
      <circle cx="17" cy="17.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 12a8 8 0 1 1-2.2-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M20 5v5h-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="10" r="5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 15.5 8 21l4-2 4 2-1-5.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 19s-6.5-4.1-8.4-7.4C2 9.2 3.2 6 6.4 6c1.8 0 3.1 1 3.6 2.2C10.5 7 11.8 6 13.6 6c3.2 0 4.4 3.2 2.8 5.6C18.5 14.9 12 19 12 19Z"
        stroke="#E91E63"
        strokeWidth="1.7"
      />
    </svg>
  );
}
