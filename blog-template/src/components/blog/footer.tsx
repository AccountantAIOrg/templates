import Link from "next/link";
import { posts } from "@/lib/blog-data";
import { BrandLogo } from "./brand-logo";
import {
  BehanceIcon,
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
} from "./icons";

const footerCategories = [
  { label: "Lifestyle", href: "/blog/category/lifestyle" },
  { label: "Business", href: "/blog/category/business" },
  { label: "Science", href: "/blog/category/science" },
  { label: "Technology", href: "/blog/category/technology" },
  { label: "Gaming", href: "/blog/category/gaming" },
];

const footerCategories2 = [
  { label: "Culture", href: "/blog/category/culture" },
  { label: "Become an author", href: "/contact" },
  { label: "Education", href: "/blog/category/education" },
  { label: "Environment", href: "/blog/category/environment" },
  { label: "Beauty", href: "/blog/category/beauty" },
];

export function Footer() {
  const findOutMore = posts.slice(0, 2);
  return (
    <footer className="overflow-hidden bg-neutral-200">
      <div className="container-page">
        <div className="sec-padding grid gap-5 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 lg:pe-5">
            <div className="flex items-center gap-2">
              <Link href="/">
                <BrandLogo />
              </Link>
              <p className="m-0 text-sm text-neutral-600">The colors of life.</p>
            </div>
            <p className="mt-4 max-w-sm text-sm text-neutral-900">
              Blending tech, life, and business. Stay informed with fresh trends,
              smart insights, and expert takes across every topic that matters.
            </p>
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

          {/* Links + find out more */}
          <div className="lg:col-span-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <h6 className="mb-3 text-sm font-bold text-neutral-900">
                  Categories
                </h6>
                <ul className="m-0 list-none p-0">
                  {footerCategories.map((c) => (
                    <li key={c.label} className="mb-3">
                      <Link
                        href={c.href}
                        className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="m-0 mt-5 list-none p-0">
                  {footerCategories2.map((c) => (
                    <li key={c.label} className="mb-3">
                      <Link
                        href={c.href}
                        className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden lg:col-span-1 lg:block" />

              <div className="flex flex-col gap-4 lg:col-span-8">
                <h6 className="mb-2 text-sm font-bold text-neutral-900">
                  Find Out More
                </h6>
                {findOutMore.map((post) => (
                  <article
                    key={post.slug}
                    className="flex max-w-[350px] items-center gap-[10px]"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative inline-grid shrink-0 overflow-hidden"
                    >
                      <img
                        src={post.image}
                        alt=""
                        className="h-[83px] w-[108px] rounded-[10px] object-cover"
                      />
                    </Link>
                    <div className="flex-1">
                      <h6 className="mb-2 text-sm font-bold leading-snug text-neutral-900 text-truncate-2">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="hover:underline decoration-1 underline-offset-4"
                        >
                          {post.title}
                        </Link>
                      </h6>
                      <div className="flex items-center text-xs text-neutral-600">
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-t border-neutral-300 py-5 lg:justify-between lg:gap-5">
          <p className="m-0 text-sm text-neutral-500">
            2026 Copyright @ <span className="text-neutral-900">krut</span>.
            All Rights Reserved
          </p>
          <div className="flex gap-4 lg:gap-5">
            <a
              href="#"
              className="px-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
            >
              Private policy
            </a>
            <a
              href="#"
              className="px-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
            >
              Term &amp; Condition
            </a>
            <a
              href="#"
              className="px-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
            >
              Advertise
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
