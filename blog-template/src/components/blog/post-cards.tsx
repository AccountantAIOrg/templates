import Link from "next/link";
import type { Author, Post } from "@/lib/blog-data";
import { authorById, categoryBySlug, formatDate } from "@/lib/blog-data";
import {
  ArrowRightIcon,
  BookmarkIcon,
  CommentIcon,
  PlayIcon,
  SparkleIcon,
} from "./icons";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Category badge                                                      */
/* ------------------------------------------------------------------ */

const toneClasses: Record<number, string> = {
  1: "bg-tone-1 text-neutral-900",
  2: "bg-tone-2 text-neutral-900",
  3: "bg-tone-3 text-neutral-900",
  4: "bg-tone-4 text-neutral-900",
  5: "bg-tone-5 text-neutral-900",
};

export function CategoryBadge({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const cat = categoryBySlug(category);
  return (
    <Link
      href={`/blog/category/${cat.slug}`}
      className={cn(
        "badge-cat hover:opacity-90 transition-opacity",
        toneClasses[cat.tone] ?? toneClasses[1],
        className
      )}
    >
      {cat.name}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Card corner decoration                                              */
/* ------------------------------------------------------------------ */

export function CardCorner({
  href,
  white = false,
  noBorder = false,
}: {
  href?: string;
  white?: boolean;
  noBorder?: boolean;
}) {
  return (
    <span
      className={cn("card-corner", white && "white", noBorder && "no-border")}
      aria-hidden="true"
    >
      {href ? (
        <Link href={href} className="arrow-box" tabIndex={-1} aria-label="Read more">
          <ArrowRightIcon className="h-5 w-5" />
        </Link>
      ) : (
        <span className="arrow-box">
          <ArrowRightIcon className="h-5 w-5" />
        </span>
      )}
      <span className="curve-one" />
      <span className="curve-two" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Shared meta bits                                                    */
/* ------------------------------------------------------------------ */

function AuthorLine({ author }: { author: Author }) {
  return (
    <Link href={`/blog/author/${author.id}`} className="flex items-center gap-2">
      <span className="relative inline-block overflow-hidden rounded-full">
        <img
          src={author.avatar}
          alt={author.name}
          className="h-9 w-9 rounded-full object-cover"
        />
      </span>
      <span className="text-sm font-regular text-foreground">{author.name}</span>
    </Link>
  );
}

function DateRead({ post, dark = false }: { post: Post; dark?: boolean }) {
  return (
    <ul className="flex items-center gap-4 p-0 m-0 list-none">
      <li>
        <p
          className={cn(
            "m-0 text-xs",
            dark ? "text-white" : "text-neutral-600"
          )}
        >
          {formatDate(post.date)}
        </p>
      </li>
      <li>
        <p
          className={cn(
            "m-0 text-xs",
            dark ? "text-white" : "text-neutral-600"
          )}
        >
          {post.readTime}
        </p>
      </li>
    </ul>
  );
}

export function PostStats({
  post,
  className,
  colorClass = "text-neutral-600",
}: {
  post: Post;
  className?: string;
  colorClass?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", colorClass, className)}>
      <span className="flex items-center gap-1 text-xs">
        <CommentIcon className="h-[18px] w-[18px]" />
        {post.comments}
      </span>
      <span className="flex items-center gap-1 text-xs">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden
        >
          <path
            d="M10 12.0833C11.1506 12.0833 12.0833 11.1506 12.0833 10C12.0833 8.84943 11.1506 7.91667 10 7.91667C8.84943 7.91667 7.91667 8.84943 7.91667 10C7.91667 11.1506 8.84943 12.0833 10 12.0833Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.0833 10C17.0833 10 15 14.5833 10 14.5833C5 14.5833 2.91667 10 2.91667 10C2.91667 10 5 5.41667 10 5.41667C15 5.41667 17.0833 10 17.0833 10Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {post.views}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card 1 — large featured post                                        */
/* ------------------------------------------------------------------ */

export function Card1({ post, className }: { post: Post; className?: string }) {
  const author = authorById(post.author);
  return (
    <article className={cn("group", className)}>
      <div className="relative block overflow-hidden rounded-16">
        <Link
          href={`/blog/${post.slug}`}
          className="thumbnail relative block"
        >
          <img
            src={post.image}
            alt={post.title}
            className="aspect-[4/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <CategoryBadge category={post.category} className="absolute top-3 left-3" />
      </div>
      <div className="relative -mt-16 mx-5 flex items-stretch justify-between gap-6 rounded-2xl border border-neutral-200 bg-white/90 p-6 backdrop-blur-[15px]">
        <div className="left flex flex-col justify-between gap-4">
          <div>
            <h5 className="mb-0 text-lg font-bold leading-snug text-foreground">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:underline decoration-1 underline-offset-4"
              >
                {post.title}
              </Link>
            </h5>
            <p className="mt-3 mb-0 text-sm text-neutral-600 text-truncate-3">
              {post.excerpt}
            </p>
          </div>
          <div className="bottom mt-auto flex flex-wrap items-center gap-2 pt-4">
            <AuthorLine author={author} />
            <DateRead post={post} />
          </div>
        </div>
        <div className="right hidden flex-col items-end justify-between gap-6 md:flex">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white text-neutral-600 hover:text-neutral-900">
            <BookmarkIcon />
          </span>
          <PostStats post={post} />
        </div>
        <CardCorner href={`/blog/${post.slug}`} />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Card 5 — image with overlay badge + corner                          */
/* ------------------------------------------------------------------ */

export function Card5({
  post,
  className,
  cornerWhite = true,
}: {
  post: Post;
  className?: string;
  cornerWhite?: boolean;
}) {
  return (
    <article className={cn("group relative", className)}>
      <div className="relative block overflow-hidden rounded-16">
        <Link
          href={`/blog/${post.slug}`}
          className="thumbnail relative block min-h-[229px]"
        >
          <img
            src={post.image}
            alt={post.title}
            className="aspect-[3/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <CategoryBadge category={post.category} className="absolute bottom-3 left-3" />
        <CardCorner href={`/blog/${post.slug}`} white={cornerWhite} noBorder />
      </div>
      <div className="card-body mt-4">
        <h6 className="mb-0 text-base font-bold leading-snug text-foreground">
          <Link
            href={`/blog/${post.slug}`}
            className="text-truncate-2 hover:underline decoration-1 underline-offset-4"
          >
            {post.title}
          </Link>
        </h6>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Card 6 — horizontal compact                                         */
/* ------------------------------------------------------------------ */

export function Card6({ post, className }: { post: Post; className?: string }) {
  return (
    <article
      className={cn(
        "flex items-center gap-[18px] rounded-16 border border-neutral-200 bg-card p-[14px] transition-all duration-300 hover:shadow-[0_20px_60px_0_rgba(0,0,0,0.08)]",
        className
      )}
    >
      <Link href={`/blog/${post.slug}`} className="thumbnail shrink-0">
        <img
          src={post.image}
          alt={post.title}
          className="h-[84px] w-[110px] rounded-xl object-cover"
        />
      </Link>
      <div className="card-body flex-1">
        <h6 className="mb-2 text-[15px] font-bold leading-snug text-foreground">
          <Link
            href={`/blog/${post.slug}`}
            className="text-truncate-2 hover:underline decoration-1 underline-offset-4"
          >
            {post.title}
          </Link>
        </h6>
        <DateRead post={post} />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Card 7 — vertical with video button                                 */
/* ------------------------------------------------------------------ */

export function Card7({ post, className }: { post: Post; className?: string }) {
  const author = authorById(post.author);
  return (
    <article className={cn("group h-full", className)}>
      <div className="relative flex h-full flex-col justify-between gap-10 rounded-2xl border border-neutral-200 bg-card p-[30px]">
        <div className="card-corner">
          <span className="arrow-box">
            <ArrowRightIcon className="h-5 w-5" />
          </span>
          <span className="curve-one" />
          <span className="curve-two" />
        </div>
        <div className="flex flex-col">
          <div className="card-info mb-3 flex flex-wrap items-center gap-2">
            <CategoryBadge category={post.category} />
            <span className="text-xs text-neutral-600">{post.readTime}</span>
            <span className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:text-neutral-900">
              <BookmarkIcon />
            </span>
          </div>
          <Link href={`/blog/${post.slug}`} className="block">
            <h6 className="mb-4 text-xl font-bold leading-snug text-foreground hover:underline decoration-1 underline-offset-4">
              {post.title}
            </h6>
          </Link>
          <Link
            href={`/blog/${post.slug}`}
            className="thumbnail relative block min-h-[206px] overflow-hidden rounded-16"
          >
            <img
              src={post.image}
              alt={post.title}
              className="aspect-[16/10] w-full object-cover"
            />
            <span className="play-btn absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <PlayIcon />
            </span>
          </Link>
          <p className="mt-4 mb-0 text-sm text-neutral-600 text-truncate-3 pe-5">
            {post.excerpt}
          </p>
        </div>
        <div className="bottom flex items-center justify-between pt-4">
          <AuthorLine author={author} />
          <PostStats post={post} />
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Card 9 — horizontal full row                                        */
/* ------------------------------------------------------------------ */

export function Card9({ post, className }: { post: Post; className?: string }) {
  return (
    <article className={cn("group flex flex-col gap-2 md:flex-row", className)}>
      <Link
        href={`/blog/${post.slug}`}
        className="relative block min-w-[260px] max-w-full overflow-hidden rounded-16 md:max-w-[260px]"
      >
        <img
          src={post.image}
          alt={post.title}
          className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 md:aspect-auto"
        />
      </Link>
      <div className="relative flex flex-col justify-between rounded-2xl border border-neutral-200 bg-card p-[25px] pr-[70px]">
        <div className="card-corner">
          <span className="arrow-box">
            <ArrowRightIcon className="h-5 w-5" />
          </span>
          <span className="curve-one" />
          <span className="curve-two" />
        </div>
        <div>
          <div className="card-info mb-3 flex items-center gap-2">
            <CategoryBadge category={post.category} />
            <span className="text-xs text-neutral-600">{post.readTime}</span>
          </div>
          <h6 className="mt-3 mb-0 text-lg font-bold leading-snug text-foreground">
            <Link
              href={`/blog/${post.slug}`}
              className="text-truncate-1 hover:underline decoration-1 underline-offset-4"
            >
              {post.title}
            </Link>
          </h6>
          <p className="mt-3 mb-0 text-sm text-neutral-600 text-truncate-2">
            {post.excerpt}
          </p>
        </div>
        <div className="bottom mt-auto flex justify-end pt-4">
          <PostStats post={post} />
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Card 11 — standard vertical post (archive)                          */
/* ------------------------------------------------------------------ */

export function Card11({ post, className }: { post: Post; className?: string }) {
  const author = authorById(post.author);
  return (
    <article className={cn("group h-full", className)}>
      <div className="relative flex h-full flex-col gap-4">
        <div className="relative block overflow-hidden rounded-16">
          <Link
            href={`/blog/${post.slug}`}
            className="thumbnail relative block"
          >
            <img
              src={post.image}
              alt={post.title}
              className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <CategoryBadge category={post.category} className="absolute bottom-3 left-3" />
        </div>
        <div className="relative flex flex-1 flex-col justify-between rounded-2xl border border-neutral-200 bg-card p-6 pr-16">
          <div className="card-corner">
            <span className="arrow-box">
              <ArrowRightIcon className="h-5 w-5" />
            </span>
            <span className="curve-one" />
            <span className="curve-two" />
          </div>
          <div>
            <div className="card-info mb-2 flex items-center gap-2">
              <span className="text-xs text-neutral-600">{post.readTime}</span>
            </div>
            <h6 className="mb-2 text-lg font-bold leading-snug text-foreground">
              <Link
                href={`/blog/${post.slug}`}
                className="text-truncate-2 hover:underline decoration-1 underline-offset-4"
              >
                {post.title}
              </Link>
            </h6>
            <p className="m-0 text-sm text-neutral-600 text-truncate-3">
              {post.excerpt}
            </p>
          </div>
          <div className="bottom mt-4 flex items-center justify-between border-t border-neutral-200 pt-4">
            <AuthorLine author={author} />
            <DateRead post={post} />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Card 10 — compact                                                   */
/* ------------------------------------------------------------------ */

export function Card10({
  post,
  style = 1,
  className,
  titleClass,
}: {
  post: Post;
  style?: 1 | 2;
  className?: string;
  titleClass?: string;
}) {
  return (
    <article
      className={cn(
        "flex items-center gap-[10px]",
        style === 2
          ? "max-w-[350px] self-stretch flex-row-reverse rounded-16 border border-neutral-200 bg-card p-[14px]"
          : "max-w-[350px]",
        className
      )}
    >
      <Link
        href={`/blog/${post.slug}`}
        className={cn(
          "card-img relative inline-grid shrink-0 overflow-hidden",
          style === 2 ? "min-h-[83px] min-w-[108px]" : "block w-full"
        )}
      >
        <img
          src={post.image}
          alt={post.title}
          className={cn(
            "object-cover",
            style === 2
              ? "h-[83px] w-[108px] rounded-[10px]"
              : "aspect-[5/4] w-full rounded-[10px]"
          )}
        />
      </Link>
      <div className="card-body flex-1">
        <h6
          className={cn(
            "mb-2 text-sm font-bold leading-snug text-foreground",
            style === 2 ? "fs-7 text-truncate-2" : "fs-6 text-truncate-2",
            titleClass
          )}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="hover:underline decoration-1 underline-offset-4"
          >
            {post.title}
          </Link>
        </h6>
        <div className="flex items-center text-xs text-neutral-600">
          <span>{formatDate(post.date)}</span>
          <ul className="m-0 flex list-none items-center gap-1 ps-4">
            <li>
              <span>{post.readTime}</span>
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Section title + view more                                           */
/* ------------------------------------------------------------------ */

export function ViewMore({
  href,
  label = "View More",
  white = false,
}: {
  href: string;
  label?: string;
  white?: boolean;
}) {
  return (
    <Link href={href} className={cn("view-more", white && "white")}>
      <span className="circle" aria-hidden="true">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </span>
      <span className="button-text">{label}</span>
    </Link>
  );
}

export function SectionTitle({
  title,
  subtitle,
  href,
  viewMoreLabel,
  dark = false,
  className,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  viewMoreLabel?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("section-title", dark && "dark", className)}>
      <div className="">
        <div className="flex items-center gap-2">
          <SparkleIcon className="h-6 w-6" />
          <h5 className="mb-0 text-xl font-bold text-foreground">{title}</h5>
        </div>
        {subtitle && (
          <p className="mb-2 ms-3 hidden text-sm text-neutral-600 lg:block">
            {subtitle}
          </p>
        )}
      </div>
      {href && (
        <div className="hidden md:block">
          <ViewMore href={href} label={viewMoreLabel} white={dark} />
        </div>
      )}
    </div>
  );
}
