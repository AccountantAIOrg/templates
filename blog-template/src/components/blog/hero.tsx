"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroPosts } from "@/lib/blog-data";
import { authorById, categoryBySlug, formatDateLong } from "@/lib/blog-data";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const slides = heroPosts;

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const active = slides[index];

  return (
    <section className="relative">
      {/* Crossfading background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center transition-[background-image] duration-[800ms] ease-in-out"
        style={{ backgroundImage: `url(${active.image})` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20"
      />

      <div className="container-page relative">
        <div className="relative py-24 lg:py-[170px]">
          {/* Slider controls */}
          <div className="absolute top-6 right-0 z-10 flex items-center justify-between gap-3">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setIndex((i) => (i - 1 + slides.length) % slides.length)
              }
              className="swiper-btn-prev"
            >
              <ArrowLeftIcon className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setIndex((i) => (i + 1) % slides.length)}
              className="swiper-btn-next"
            >
              <ArrowRightIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="max-w-2xl">
            {slides.map((slide, i) => {
              const author = authorById(slide.author);
              const cat = categoryBySlug(slide.category);
              const isActive = i === index;
              return (
                <article
                  key={slide.slug}
                  className={cn(
                    "transition-opacity duration-700",
                    isActive ? "opacity-100" : "hidden"
                  )}
                >
                  <Link
                    href={`/blog/category/${cat.slug}`}
                    className="badge-cat mb-3 bg-white/90 text-[#0e0e0f] hover:bg-white"
                  >
                    {cat.name}
                  </Link>
                  <h5 className="changeless mb-0 max-w-xl text-3xl font-bold leading-tight text-white lg:text-[40px]">
                    <Link href={`/blog/${slide.slug}`} className="hover:underline decoration-1 underline-offset-4">
                      {slide.title}
                    </Link>
                  </h5>
                  <p className="changeless mt-3 mb-0 max-w-lg text-sm text-white/90">
                    {slide.excerpt}
                  </p>
                  <div className="bottom mt-auto flex flex-wrap items-center gap-2 pt-8">
                    <Link
                      href={`/blog/author/${author.id}`}
                      className="flex items-center gap-2"
                    >
                      <img
                        src={author.avatar}
                        alt={author.name}
                        className="h-11 w-11 rounded-full object-cover"
                      />
                      <span className="changeless text-sm text-white">
                        {author.name}
                      </span>
                    </Link>
                    <ul className="m-0 flex list-none items-center gap-4 ps-3">
                      <li>
                        <p className="changeless m-0 text-sm text-white">
                          {formatDateLong(slide.date)}
                        </p>
                      </li>
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination dots */}
          <div className="mt-12 flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === index ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
