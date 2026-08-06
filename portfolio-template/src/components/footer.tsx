import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { brand, navItems } from "@/lib/portfolio";
import { Reveal } from "@/components/reveal";

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Twitter / X", href: "https://x.com" },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-24 sm:px-8 md:pt-36 lg:px-12">
        <Reveal>
          <p className="eyebrow mb-6 text-fog">05 — Contact</p>
          <h2 className="font-display display-tracked text-[clamp(3.4rem,11vw,12rem)] leading-[0.85]">
            HAVE A
            <br />
            PROJECT
            <br />
            IN MIND?
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <p className="max-w-md text-lg leading-relaxed text-smoke md:text-xl">
              Let's build something worth remembering. I'm currently{" "}
              <span className="font-serif italic text-ink">
                available for select projects
              </span>{" "}
              worldwide.
            </p>
            <a
              href="mailto:hello@Krutwalker.com"
              className="brushed group inline-flex items-center gap-3 self-start px-8 py-4 text-[0.75rem] font-semibold tracking-[0.28em] text-white transition hover:-translate-y-0.5 hover:brightness-110"
            >
              hello@Krutwalker.com
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl leading-none">
              {brand}
              <span className="ml-2 inline-block h-2 w-2 bg-ink" />
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-smoke">
              Independent UX/UI designer crafting sharp, minimal interfaces for
              ambitious brands.
            </p>
          </div>
          <nav
            className="grid grid-cols-2 gap-6 md:justify-self-center"
            aria-label="Footer"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[0.6875rem] font-medium tracking-[0.3em] text-smoke transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="md:justify-self-end">
            <p className="eyebrow mb-5 text-fog">Elsewhere</p>
            <ul className="flex flex-col gap-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 text-sm tracking-wide text-smoke transition-colors hover:text-ink"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-ink/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs tracking-[0.2em] text-fog">
            ©2026 Krut Walker — All rights reserved
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.3em] transition-colors hover:text-smoke"
          >
            Back to top
            <span className="flex h-10 w-10 items-center justify-center border border-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
              <ArrowUp className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
