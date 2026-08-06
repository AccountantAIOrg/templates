import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

export function Pagination({
  current,
  totalPages,
  basePath = "/blog",
}: {
  current: number;
  totalPages: number;
  basePath?: string;
}) {
  if (totalPages <= 1) return null;

  const pageNumbers: (number | "…")[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - current) <= 1) {
      pageNumbers.push(i);
    } else if (pageNumbers[pageNumbers.length - 1] !== "…") {
      pageNumbers.push("…");
    }
  }

  const pageHref = (n: number) => (n === 1 ? basePath : `${basePath}?page=${n}`);

  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center gap-2">
      {current > 1 ? (
        <Link
          href={pageHref(current - 1)}
          aria-label="Previous page"
          className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
        >
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
      ) : (
        <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-neutral-100 text-neutral-300">
          <ArrowLeftIcon className="h-4 w-4" />
        </span>
      )}

      {pageNumbers.map((n, i) =>
        n === "…" ? (
          <span key={`dots-${i}`} className="px-1 text-neutral-400">
            …
          </span>
        ) : (
          <Link
            key={n}
            href={pageHref(n)}
            aria-current={n === current ? "page" : undefined}
            className={cn(
              "flex h-[46px] w-[46px] items-center justify-center rounded-full border text-sm transition-colors",
              n === current
                ? "border-neutral-900 bg-neutral-900 font-semibold text-white"
                : "border-neutral-200 text-neutral-600 hover:border-neutral-900 hover:text-neutral-900"
            )}
          >
            {n}
          </Link>
        )
      )}

      {current < totalPages ? (
        <Link
          href={pageHref(current + 1)}
          aria-label="Next page"
          className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
        >
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      ) : (
        <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-neutral-100 text-neutral-300">
          <ArrowRightIcon className="h-4 w-4" />
        </span>
      )}
    </nav>
  );
}
