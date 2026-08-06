import { ArrowUpRight } from "lucide-react";
import { journalEntries } from "@/lib/portfolio";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function Journal() {
  return (
    <section id="journal" className="relative border-t border-ink/15">
      <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 md:py-36 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow mb-4 text-fog">04 — Journal</p>
            <h2 className="font-display display-tracked text-5xl leading-[0.9] sm:text-7xl lg:text-8xl">
              NOTES &amp;
              <br />
              ESSAYS
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-sm leading-relaxed text-smoke">
              Field notes on design systems, research and the craft of making
              interfaces feel inevitable.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <ul>
            {journalEntries.map((entry, i) => (
              <li key={entry.title}>
                <a
                  href="#contact"
                  className={cn(
                    "group flex items-center justify-between gap-6 border-t border-ink/15 py-8 transition-colors duration-300 hover:bg-ink hover:text-paper md:py-10",
                    i === journalEntries.length - 1 && "border-b"
                  )}
                >
                  <span className="font-display text-3xl leading-none text-fog transition-colors duration-300 group-hover:text-paper/60 sm:text-5xl">
                    0{i + 1}
                  </span>
                  <span className="flex-1 text-left">
                    <span className="block font-display text-xl tracking-wide sm:text-3xl">
                      {entry.title}
                    </span>
                    <span className="eyebrow mt-3 block text-fog transition-colors duration-300 group-hover:text-paper/60">
                      {entry.tag}
                    </span>
                  </span>
                  <span className="hidden text-xs tracking-[0.25em] text-smoke transition-colors duration-300 group-hover:text-paper/70 sm:block">
                    {entry.date}
                  </span>
                  <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
