const items = ["Selected Work", "UX/UI Design", "2016 — 2026", "Typography", "Krut Walker"];

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-ink bg-paper py-5">
      <div className="animate-marquee flex w-max whitespace-nowrap">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {items.map((item) => (
              <span key={`${half}-${item}`} className="flex items-center">
                <span className="font-display text-3xl leading-none uppercase sm:text-5xl">
                  {item}
                </span>
                <span className="mx-6 h-2 w-2 bg-ink sm:mx-10" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
