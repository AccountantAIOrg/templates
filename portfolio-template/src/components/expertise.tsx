import { ArrowUpRight, Boxes, Clapperboard, Eye, Search } from "lucide-react";
import { expertiseItems } from "@/lib/portfolio";
import { Reveal } from "@/components/reveal";

const icons = [Search, Eye, Clapperboard, Boxes];

export function Expertise() {
  return (
    <section id="expertise" className="relative">
      <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 md:py-36 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow mb-4 text-fog">01 — Services</p>
            <h2 className="font-display display-tracked text-5xl leading-[0.9] sm:text-7xl lg:text-8xl">
              WHAT I
              <br />
              DO BEST
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-sm leading-relaxed text-smoke">
              Four disciplines, one obsession — products that communicate
              clearly, feel effortless and hold up under scrutiny.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {expertiseItems.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.title} as="article" delay={i * 90}>
                <div className="group flex h-full flex-col justify-between gap-16 bg-paper p-8 transition-colors duration-300 hover:bg-ink hover:text-paper lg:p-10">
                  <div className="flex items-start justify-between">
                    <Icon className="h-9 w-9" strokeWidth={1.25} />
                    <span className="font-display text-sm tracking-widest">
                      {item.index}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl leading-tight tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-fog transition-colors duration-300 group-hover:text-paper/70">
                      {item.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.28em] opacity-0 transition-all duration-300 group-hover:opacity-100">
                      Learn More
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
