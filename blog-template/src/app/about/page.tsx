import Link from "next/link";
import { authors } from "@/lib/blog-data";
import { NewsletterBlock } from "@/components/blog/newsletter";
import { SparkleIcon } from "@/components/blog/icons";

export const metadata = { title: "About us — krut" };

export default function AboutPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url(/assets/imgs/page/bg-archive1.png)" }}
        />
        <div className="container-page relative py-20 text-center lg:py-24">
          <div className="mx-auto mb-4 flex items-center justify-center gap-2">
            <SparkleIcon className="h-8 w-8 text-foreground/30" />
          </div>
          <h1 className="mb-0 text-4xl font-bold text-foreground lg:text-5xl">
            The colors of life
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-neutral-600">
            Blending tech, life, and business. Stay informed with fresh trends,
            smart insights, and expert takes across every topic that matters.
          </p>
        </div>
      </section>

      <section className="sec-padding">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-foreground">
              Our story
            </h2>
            <div className="space-y-4 text-[15px] leading-7 text-neutral-700">
              <p>
                krut began as a simple idea: that good writing still matters
                in a world of endless scroll. We publish thoughtful stories about
                technology, culture, science, and design — the topics that shape
                how we live and work.
              </p>
              <p>
                Our contributors are writers, researchers, and industry insiders
                who care about clarity. Every piece is edited with an eye toward
                accuracy, context, and genuine insight.
              </p>
              <p>
                Whether you&apos;re here for the latest in AI, a deeper look at
                urban fashion, or the science behind happiness — welcome. We&apos;re
                glad you found us.
              </p>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-bold text-foreground">Our team</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {authors.slice(0, 4).map((author) => (
                <div
                  key={author.id}
                  className="rounded-16 border border-neutral-200 bg-card p-6 text-center"
                >
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="mx-auto mb-3 h-20 w-20 rounded-full object-cover"
                  />
                  <h6 className="mb-0 text-base font-bold text-foreground">
                    {author.name}
                  </h6>
                  <p className="mt-1 text-xs text-neutral-500">{author.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page flex justify-center">
          <NewsletterBlock />
        </div>
      </section>
    </main>
  );
}
