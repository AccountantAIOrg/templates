import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/portfolio";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const offsets = ["md:mt-0", "md:mt-16", "md:mt-32"];
const z = ["md:z-10", "md:z-20", "md:z-30"];

export function Projects() {
  return (
    <section id="projects" className="relative">
      <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 md:py-36 lg:px-12">
        <div className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow mb-4 text-fog">02 — Selected Work</p>
            <h2 className="font-display display-tracked text-5xl leading-[0.9] sm:text-7xl lg:text-8xl">
              FEATURED
              <br />
              PROJECTS
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <a
              href="#journal"
              className="group inline-flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.3em]"
            >
              View All Work
              <span className="inline-block h-px w-10 bg-ink transition-all duration-300 group-hover:w-14" />
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="flex flex-col gap-14 md:flex-row">
          {projects.map((project, i) => (
            <article
              key={project.index}
              className={cn("group relative", "md:w-[34.5%]", i > 0 && "md:-ml-[3%]", offsets[i], z[i])}
            >
              <Reveal delay={i * 110}>
                <div className="relative">
                  <span className="font-display absolute -top-16 left-0 z-20 text-[5.5rem] leading-none tracking-tight text-ink transition-transform duration-500 group-hover:-translate-y-2 sm:text-[6.5rem]">
                    {project.index}
                  </span>
                  <figure className="mt-12 overflow-hidden border border-ink/20 bg-mist">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 34.5vw"
                        className="object-cover grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </figure>
                </div>
                <div className="mt-8 flex items-end justify-between gap-4 border-t border-ink/15 pt-6">
                  <div>
                    <p className="eyebrow mb-2 text-fog">{project.category}</p>
                    <h3 className="font-display text-3xl leading-none tracking-wide sm:text-4xl">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <span className="text-xs tracking-[0.25em] text-smoke">
                      {project.year}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center border border-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
