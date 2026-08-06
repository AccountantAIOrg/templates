import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { NewsletterBlock } from "@/components/blog/newsletter";
import { SparkleIcon } from "@/components/blog/icons";

export const metadata = { title: "Contact — krut" };

export default function ContactPage() {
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
            Get in touch
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-neutral-600">
            Have a story idea, a correction, or a partnership proposal? We&apos;d
            love to hear from you.
          </p>
        </div>
      </section>

      <section className="sec-padding">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <div className="grid gap-4">
              {[
                {
                  icon: Mail,
                  title: "Email us",
                  value: "hello@krut.example",
                },
                { icon: Phone, title: "Call us", value: "+1 (555) 123-4567" },
                {
                  icon: MapPin,
                  title: "Visit us",
                  value: "123 Defi Street, New York, NY",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-16 border border-neutral-200 bg-card p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="mb-0 text-sm font-bold text-foreground">
                      {item.title}
                    </p>
                    <p className="m-0 text-sm text-neutral-600">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-16 border border-neutral-200 bg-card p-8">
            <h2 className="mb-5 text-2xl font-bold text-foreground">
              Send us a message
            </h2>
            <form className="grid gap-3">
              <input
                type="text"
                placeholder="Your name"
                className="h-12 w-full rounded-full border border-neutral-200 bg-card px-5 text-sm text-neutral-600 outline-none focus:border-neutral-900"
              />
              <input
                type="email"
                placeholder="Your email"
                className="h-12 w-full rounded-full border border-neutral-200 bg-card px-5 text-sm text-neutral-600 outline-none focus:border-neutral-900"
              />
              <input
                type="text"
                placeholder="Subject"
                className="h-12 w-full rounded-full border border-neutral-200 bg-card px-5 text-sm text-neutral-600 outline-none focus:border-neutral-900"
              />
              <textarea
                placeholder="Your message"
                rows={5}
                className="w-full rounded-2xl border border-neutral-200 bg-card px-5 py-3 text-sm text-neutral-600 outline-none focus:border-neutral-900"
              />
              <button
                type="submit"
                className="h-12 w-fit rounded-full bg-neutral-900 px-8 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
              >
                Send message
              </button>
            </form>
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
