"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { brand, navItems } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/90 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="#home"
          className="font-display text-2xl leading-none tracking-tight"
          aria-label={`${brand} — home`}
        >
          {brand}
          <span className="ml-2 inline-block h-2 w-2 bg-ink" />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative text-[0.6875rem] font-medium tracking-[0.32em] text-ink transition-opacity hover:opacity-60"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center border border-ink/30 lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-ink/20 bg-paper transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav
          className="flex flex-col px-5 py-4 sm:px-8"
          aria-label="Mobile"
        >
          {navItems.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center justify-between border-b border-ink/10 py-4 font-display text-3xl leading-none",
                open && "menu-in",
                i === navItems.length - 1 && "border-b-0"
              )}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {item.label}
              <span className="text-sm font-sans font-medium tracking-widest opacity-40">
                0{i + 1}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
