import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { bio, clientAvatars, heroPortrait } from "@/lib/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div
          className="hero-in flex items-center justify-between gap-4 pt-8 pb-10 sm:pt-12 sm:pb-16"
          style={{ animationDelay: "80ms" }}
        >
          <span className="eyebrow text-ink">UX/UI Designer</span>
          <span className="eyebrow hidden text-fog md:block">
            Portfolio — ©2026
          </span>
          <span className="eyebrow text-ink">Based in Lisbon</span>
        </div>

        <h1
          className="hero-in font-display display-tracked text-center leading-[0.86] text-[clamp(4.2rem,16vw,17rem)]"
          style={{ animationDelay: "160ms" }}
        >
          Krut
          <br />
          WALKER
        </h1>

        <div
          className="hero-in relative z-10 -mt-[clamp(1.5rem,7vw,7rem)] flex justify-center px-6"
          style={{ animationDelay: "280ms" }}
        >
          <figure className="relative w-[min(70vw,24rem)]">
            <div className="border border-ink p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                <Image
                  src={heroPortrait.src}
                  alt={heroPortrait.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 70vw, 24rem"
                  className="object-cover grayscale contrast-110"
                />
              </div>
            </div>
            <figcaption className="flex items-center justify-between gap-4 pt-3">
              <span className="eyebrow text-fog">Krut Walker — Portrait</span>
              <span className="eyebrow text-fog">2026</span>
            </figcaption>
          </figure>
        </div>

        <div className="relative z-20 grid gap-14 pb-20 pt-16 md:grid-cols-[1.2fr_0.8fr_1fr] md:gap-10 md:pb-28 md:pt-24">
          <div className="flex flex-col items-start justify-end gap-6">
            <div className="flex -space-x-4">
              {clientAvatars.map((client) => (
                <span
                  key={client.src}
                  className="h-12 w-12 overflow-hidden rounded-full border-2 border-paper bg-mist"
                >
                  <Image
                    src={client.src}
                    alt={client.alt}
                    width={48}
                    height={48}
                    className="h-full w-full object-cover grayscale"
                  />
                </span>
              ))}
            </div>
            <p className="font-display text-5xl leading-none sm:text-6xl">
              100+
              <span className="ml-3 font-serif text-3xl italic text-smoke sm:text-4xl">
                reviews
              </span>
            </p>
            <p className="max-w-[18rem] text-sm leading-relaxed text-smoke">
              Five-star reviews from my esteemed clients.
            </p>
          </div>

          <div className="hidden flex-col justify-end border-l border-ink/15 pl-10 md:flex">
            <p className="font-serif text-2xl italic leading-snug">
              “Design with restraint. Ship with confidence.”
            </p>
            <p className="eyebrow mt-6 text-fog">Studio Mantra</p>
          </div>

          <div className="flex flex-col items-start justify-end gap-8 md:pl-6 lg:pl-12">
            <p className="max-w-[22rem] text-[15px] leading-relaxed text-ink/85">
              {bio}
            </p>
            <a
              href="#contact"
              className="brushed group inline-flex items-center gap-3 px-8 py-4 text-[0.75rem] font-semibold tracking-[0.28em] text-white transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Get In Touch
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="flex justify-center pb-8">
          <a
            href="#expertise"
            className="flex flex-col items-center gap-2 text-fog transition-colors hover:text-ink"
            aria-label="Scroll to expertise"
          >
            <span className="eyebrow">Scroll</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
