const LOGOS = [
  "FOUNDER FM",
  "EXECLINE",
  "NORTHSTAR",
  "LUMENCO",
  "PRAXIS",
  "ALTITUDE",
  "MERIDIAN",
  "HALCYON",
  "ATLAS·X",
  "VANTAGE",
];

export default function LogoMarquee() {
  const items = [...LOGOS, ...LOGOS];
  return (
    <section className="py-10 md:py-16 border-y border-white/5 bg-ink-950/40" data-testid="logo-marquee">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-white/40">
          Trusted by founders, executives & experts
        </p>
        <div className="mt-8 relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent z-10" />
          <div className="marquee-track gap-12 md:gap-20">
            {items.map((l, i) => (
              <span
                key={i}
                className="font-display text-lg md:text-2xl font-bold tracking-[0.18em] text-white/30 hover:text-white/70 transition-colors whitespace-nowrap"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
