import Link from "next/link";
import { authors, popularTags } from "@/lib/blog-data";
import { formatDate } from "@/lib/blog-data";
import { cn } from "@/lib/utils";
import {
  BehanceIcon,
  FacebookIcon,
  LinkedinIcon,
  SparkleIcon,
  TwitterIcon,
} from "./icons";

export function AuthorCard() {
  const author = authors[0];
  return (
    <div className="rounded-16 border border-neutral-200 bg-card p-[40px] text-center">
      <div className="mb-4 text-center">
        <img
          src={author.avatar}
          alt={author.name}
          className="mx-auto h-[154px] w-[154px] rounded-full object-cover"
        />
      </div>
      <div className="card-body text-center">
        <h5 className="mb-3 text-xl font-bold text-foreground">{author.name}</h5>
        <p className="mb-4 text-sm text-neutral-600">{author.bio}</p>
        <p className="mb-0 text-sm font-semibold text-foreground">Follow me</p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-card p-2">
          <a href="#" aria-label="Facebook" className="social-icon">
            <FacebookIcon className="h-4 w-4" />
          </a>
          <a href="#" aria-label="Twitter" className="social-icon">
            <TwitterIcon className="h-4 w-4" />
          </a>
          <a href="#" aria-label="LinkedIn" className="social-icon">
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a href="#" aria-label="Behance" className="social-icon">
            <BehanceIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function WidgetHeading({ title }: { title: string }) {
  return (
    <div className="mb-3 mt-5 flex items-center gap-2">
      <SparkleIcon className="h-6 w-6" />
      <h5 className="mb-0 text-xl font-bold text-foreground">{title}</h5>
    </div>
  );
}

export function TagItem({
  name,
  count,
  href = "#",
}: {
  name: string;
  count: number;
  href?: string;
}) {
  return (
    <Link href={href} className="tag-item">
      <span>{name}</span>
      <span className="number">{count}</span>
    </Link>
  );
}

export function PopularTags() {
  return (
    <div>
      <WidgetHeading title="Popular tags" />
      <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
        {popularTags.map((tag) => (
          <li key={tag.name}>
            <TagItem name={tag.name} count={tag.count} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WeeklyTrending() {
  const items = [
    {
      title: "Stay Informed with Global Headlines",
      date: "16 Jul, 2026",
      image: "/assets/imgs/other/img-other-1.png",
      href: "/blog/stay-informed-global-headlines",
    },
    {
      title: "The Rise of Mindful Living in a Digital World",
      date: "16 Jul, 2026",
      image: "/assets/imgs/other/img-other-2.png",
      href: "/blog/mindful-living-digital-world",
    },
    {
      title: "Streaming Wars: Who's Winning in 2026?",
      date: "16 Jul, 2026",
      image: "/assets/imgs/other/img-other-14.png",
      href: "/blog/streaming-wars-2026",
    },
    {
      title: "Minimalism in Design: Why Less is Still More",
      date: "16 Jul, 2026",
      image: "/assets/imgs/other/img-other-15.png",
      href: "/blog/minimalist-design",
    },
  ];
  return (
    <div>
      <WidgetHeading title="Weekly trending" />
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="flex max-w-[350px] flex-row-reverse items-center gap-[10px] self-stretch rounded-16 border border-neutral-200 bg-card p-[14px]"
          >
            <Link
              href={item.href}
              className="relative inline-grid min-h-[83px] min-w-[108px] shrink-0 overflow-hidden"
            >
              <img
                src={item.image}
                alt=""
                className="h-[83px] w-[108px] rounded-[10px] object-cover"
              />
            </Link>
            <div className="flex-1">
              <h6 className="mb-2 text-sm font-bold leading-snug text-foreground text-truncate-2">
                <Link href={item.href} className="hover:underline decoration-1 underline-offset-4">
                  {item.title}
                </Link>
              </h6>
              <div className="flex items-center text-xs text-neutral-600">
                <span>{item.date}</span>
                <ul className="m-0 flex list-none items-center gap-1 ps-4">
                  <li>
                    <span>6 mins read</span>
                  </li>
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function SidebarWidgets({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <AuthorCard />
      <WeeklyTrending />
      <PopularTags />
    </div>
  );
}

export function formatSmallDate(iso: string): string {
  return formatDate(iso);
}
