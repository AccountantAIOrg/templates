import { stats } from "@/lib/portfolio";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section id="about" className="relative border-t border-ink/15">
      <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 md:py-36 lg:px-12">
        <Reveal>
          <p className="eyebrow mb-8 text-fog">03 — About</p>
        </Reveal>
        <Reveal delay={80}>
          <blockquote className="max-w-5xl">
            <p className="font-serif text-3xl italic leading-[1.25] sm:text-5xl lg:text-6xl">
              “Good design is obvious. Great design is&nbsp;transparent — it
              disappears into the work your&nbsp;users came to&nbsp;do.”
            </p>
            <footer className="eyebrow mt-8 text-smoke">
              Krut Walker — Design Philosophy
            </footer>
          </blockquote>
        </Reveal>

        <div className="mt-20 grid grid-cols-2 border-t border-ink/15 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 80}
              className={cn(
                "py-10 pr-6 md:py-14",
                i > 0 && "border-l border-ink/15 pl-6"
              )}
            >
              <p className="font-display text-5xl leading-none sm:text-7xl">
                {stat.value}
                <span className="font-serif italic text-smoke">
                  {stat.suffix}
                </span>
              </p>
              <p className="eyebrow mt-4 text-smoke">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
