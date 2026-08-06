"use client";

import { useState } from "react";
import { toast } from "sonner";
import { SparkleIcon } from "./icons";

export function NewsletterBlock({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Subscribed! You'll only receive valuable news updates—no spam.");
    setEmail("");
  };

  return (
    <section
      className={`relative w-full max-w-[1089px] overflow-hidden rounded-16 border border-neutral-200 bg-card px-6 py-12 ${className ?? ""}`}
    >
      <div className="absolute inset-0 -z-0 opacity-[0.06] dark:opacity-[0.12]">
        <img
          src="/assets/imgs/page/bg-home3-sec3.png"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="relative flex flex-col items-center gap-6 text-center">
        <div className="absolute top-4 right-4">
          <SparkleIcon className="h-8 w-8 text-foreground/20" />
        </div>
        <div className="max-w-md">
          <h4 className="mb-4 text-2xl font-bold text-foreground">
            {compact ? "Subscribe to our newsletter" : "Subscribe to our newsletter"}
          </h4>
          <p className="text-sm text-neutral-600">
            You&apos;ll only receive valuable news updates—no spam.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-[520px] flex-col gap-2 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="h-[54px] w-full rounded-full border border-neutral-200 bg-card px-6 text-sm text-neutral-600 outline-none transition-colors focus:border-neutral-900"
          />
          <button
            type="submit"
            className="h-[54px] shrink-0 rounded-full bg-neutral-900 px-10 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
          >
            Subscribe
          </button>
        </form>
        <p className="m-0 text-xs text-neutral-600">
          You&apos;ll only receive valuable news updates—no spam.
        </p>
      </div>
    </section>
  );
}
