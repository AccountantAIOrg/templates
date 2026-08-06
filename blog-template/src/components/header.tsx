"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { LogOut, Search, X, User, Menu } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { posts } from "@/lib/blog-data";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./blog/brand-logo";
import { BadgeNewIcon, SparkleIcon } from "./blog/icons";

const homeLinks = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

const featureGroups = [
  {
    title: "Archive layouts",
    items: [
      { label: "All posts", href: "/blog" },
      { label: "Lifestyle", href: "/blog/category/lifestyle" },
      { label: "Technology", href: "/blog/category/technology" },
      { label: "Science", href: "/blog/category/science" },
      { label: "Culture", href: "/blog/category/culture" },
    ],
  },
  {
    title: "Pages",
    items: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Sign in", href: "/sign-in" },
      { label: "Sign up", href: "/sign-up" },
    ],
  },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      className="dark-light-switcher text-neutral-900"
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className="dark-mode-invert"
        aria-hidden
      >
        <path
          d="M10.0018 0.666992C4.85543 0.666992 0.666656 4.85439 0.666656 10.0008C0.666656 15.1471 4.85543 19.3359 10.0018 19.3359C15.1482 19.3359 19.337 15.1471 19.337 10.0008C19.337 4.85439 15.1482 0.666992 10.0018 0.666992ZM10.7212 2.13662C14.7526 2.49852 17.8982 5.87302 17.8982 10.0008C17.8982 14.1285 14.7526 17.503 10.7212 17.8649V2.13662Z"
          fill="#0E0E0F"
        />
      </svg>
    </button>
  );
}

function AuthCluster() {
  const { session, isLoading, signOut } = useAuth();
  const router = useRouter();
  const user = session?.user;

  if (isLoading) {
    return <div className="h-9 w-24 animate-pulse rounded-full bg-muted" />;
  }

  if (session) {
    return (
      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-neutral-200 p-1 pe-3 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-600">
            <User className="h-4 w-4" />
          </span>
          {user?.name || "Account"}
        </button>
        <div className="invisible absolute right-0 top-full z-50 w-56 translate-y-2 rounded-2xl border border-neutral-200 bg-card p-2 opacity-0 shadow-[0_20px_60px_0_rgba(0,0,0,0.12)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
          <div className="px-3 py-2">
            <p className="truncate text-sm font-medium text-neutral-900">
              {user?.name || "User"}
            </p>
            <p className="truncate text-xs text-neutral-600">{user?.email}</p>
          </div>
          <div className="my-1 h-px bg-neutral-200" />
          <button
            type="button"
            onClick={() => {
              signOut();
              router.push("/sign-in");
            }}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/sign-in"
        className="link-effect-1 rounded-full px-4 py-2 text-sm font-medium text-neutral-900"
      >
        Sign In
      </Link>
      <Link
        href="/sign-up"
        className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
      >
        Sign Up
      </Link>
    </div>
  );
}

export function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  useEffect(() => {
    document.body.style.overflow = searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen]);

  const searchResults = query.trim()
    ? posts
        .filter((p) =>
          `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase())
        )
        .slice(0, 4)
    : [];

  const collections = posts.slice(0, 4);

  return (
    <>
      <header>
        <nav className="relative z-[100] border-b border-neutral-100 bg-background">
          <div className="container-page flex min-h-[83px] items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="block" aria-label="Home">
                <BrandLogo />
              </Link>
            </div>

            {/* Desktop nav */}
            <div className="hidden items-center gap-[42px] lg:flex">
              {/* Home dropdown */}
              <div className="group relative inline-flex py-2">
                <Link
                  href="/"
                  className="link-effect-1 pr-4 text-base text-neutral-900 hover:text-neutral-600"
                >
                  Home
                </Link>
                <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[10px] text-neutral-500">
                  ▾
                </span>
                <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 rounded-2xl border border-neutral-200 bg-card p-2 opacity-0 shadow-[0_20px_60px_0_rgba(0,0,0,0.12)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {homeLinks.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="block rounded-xl px-4 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Features dropdown */}
              <div className="group relative inline-flex py-2">
                <span className="link-effect-1 cursor-pointer pr-4 text-base text-neutral-900 hover:text-neutral-600">
                  Features
                </span>
                <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[10px] text-neutral-500">
                  ▾
                </span>
                <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-2 rounded-2xl border border-neutral-200 bg-card p-3 opacity-0 shadow-[0_20px_60px_0_rgba(0,0,0,0.12)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {featureGroups.map((group) => (
                      <div key={group.title} className="p-1">
                        <p className="mb-2 px-2 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
                          {group.title}
                        </p>
                        {group.items.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            className="block rounded-xl px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                          >
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Collections mega menu */}
              <div className="group relative inline-flex py-2">
                <span className="link-effect-1 cursor-pointer pr-4 text-base text-neutral-900 hover:text-neutral-600">
                  Collections
                </span>
                <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[10px] text-neutral-500">
                  ▾
                </span>
                <div className="invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 translate-y-2 rounded-2xl border border-neutral-200 bg-card p-4 opacity-0 shadow-[0_20px_60px_0_rgba(0,0,0,0.12)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="grid grid-cols-4 gap-3">
                    {collections.map((post) => (
                      <Link key={post.slug} href={`/blog/${post.slug}`} className="group/post">
                        <span className="relative block overflow-hidden rounded-16">
                          <img
                            src={post.image}
                            alt=""
                            className="aspect-[3/3] w-full object-cover"
                          />
                          <span className="badge-cat absolute bottom-2 left-2 bg-tone-2 text-neutral-900">
                            {post.category}
                          </span>
                        </span>
                        <span className="mt-2 block text-sm font-bold leading-snug text-neutral-900 text-truncate-2 group-hover/post:underline">
                          {post.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Trending */}
              <div className="relative inline-flex py-2">
                <span className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 text-neutral-900">
                  <BadgeNewIcon className="h-3 w-3" />
                </span>
                <Link
                  href="/blog"
                  className="link-effect-1 text-base text-neutral-900 hover:text-neutral-600"
                >
                  Trending
                </Link>
              </div>

              <Link
                href="/blog"
                className="link-effect-1 text-base text-neutral-900 hover:text-neutral-600"
              >
                Latest
              </Link>

              <Link
                href="/contact"
                className="link-effect-1 text-base text-neutral-900 hover:text-neutral-600"
              >
                Contact
              </Link>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="link-effect-2 hidden items-center gap-2 text-neutral-900 md:flex"
              >
                <Search className="h-6 w-6" strokeWidth={1.5} />
                <span className="hidden text-sm lg:block">Search</span>
              </button>

              <ThemeToggle />

              <AuthCluster />

              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setSidebarOpen(true)}
                className="text-neutral-900 lg:hidden"
              >
                <Menu className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile sidebar */}
      <div
        className={cn(
          "fixed inset-0 z-[200] transition-opacity duration-300",
          sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setSidebarOpen(false)}
        />
        <aside
          className={cn(
            "absolute top-0 right-0 bottom-0 w-[370px] max-w-[92vw] overflow-y-auto bg-neutral-50 px-5 py-8 transition-transform duration-300",
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" onClick={() => setSidebarOpen(false)}>
              <BrandLogo />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setSidebarOpen(false)}
              className="text-neutral-900"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <ul className="m-0 list-none space-y-1 p-0">
            {[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: "About us", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className="mb-1 block rounded-xl px-4 py-3 text-base font-medium text-neutral-900 transition-colors hover:bg-neutral-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2">
              <SparkleIcon className="h-6 w-6" />
              <h5 className="mb-0 text-xl font-bold text-neutral-900">
                Popular posts
              </h5>
            </div>
            <div className="flex flex-col gap-2">
              {posts.slice(0, 4).map((post) => (
                <article
                  key={post.slug}
                  className="flex max-w-[350px] flex-row-reverse items-center gap-[10px] self-stretch rounded-16 border border-neutral-200 bg-card p-[14px]"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    onClick={() => setSidebarOpen(false)}
                    className="relative inline-grid min-h-[83px] min-w-[108px] shrink-0 overflow-hidden"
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
                        onClick={() => setSidebarOpen(false)}
                        className="hover:underline decoration-1 underline-offset-4"
                      >
                        {post.title}
                      </Link>
                    </h6>
                    <p className="m-0 text-xs text-neutral-600">
                      {post.readTime}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-16 border border-neutral-200 bg-card p-6">
            <h5 className="my-2 text-lg font-bold text-neutral-900">Newsletter</h5>
            <p className="mb-4 text-sm text-neutral-600">
              Subscribe to our newsletter for updates.
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              className="mb-2 w-full rounded-full border border-neutral-200 bg-card px-5 py-3 text-sm text-neutral-600 outline-none focus:border-neutral-900"
            />
            <button
              type="button"
              className="w-full rounded-full bg-neutral-900 py-3 text-sm font-semibold text-white"
            >
              Subscribe
            </button>
          </div>

          <p className="mt-8 text-center text-xs text-neutral-500">
            2026 Copyright @ krut. All Rights Reserved
          </p>
        </aside>
      </div>

      {/* Search popup */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-[220] flex justify-center px-4 transition-all duration-300",
          searchOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        )}
      >
        <div
          className="fixed inset-0 bg-black/50"
          onClick={() => setSearchOpen(false)}
        />
        <div className="relative z-10 mt-[120px] w-full max-w-[820px] rounded-3xl border border-neutral-200 bg-card p-8 shadow-[0_30px_80px_0_rgba(0,0,0,0.25)]">
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="absolute top-4 right-4 text-neutral-600 hover:text-neutral-900"
          >
            <X className="h-6 w-6" strokeWidth={1.5} />
          </button>
          <h5 className="mb-4 text-xl font-bold text-neutral-900">Search</h5>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim()) window.location.href = `/blog?q=${encodeURIComponent(query)}`;
            }}
            className="flex flex-col gap-2 sm:flex-row"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What Are You Looking For?"
              className="h-[54px] w-full rounded-full border border-neutral-200 bg-card px-6 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900"
            />
            <button
              type="submit"
              className="h-[54px] shrink-0 rounded-full bg-neutral-900 px-8 text-sm font-semibold text-white"
            >
              Search
            </button>
          </form>

          {query.trim() ? (
            <div className="mt-6">
              <h5 className="mb-3 text-base font-bold text-neutral-900">
                Results
              </h5>
              {searchResults.length ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {searchResults.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-16 border border-neutral-200 p-3 transition-colors hover:border-neutral-900"
                    >
                      <img
                        src={post.image}
                        alt=""
                        className="h-[60px] w-[80px] rounded-[10px] object-cover"
                      />
                      <span>
                        <span className="block text-sm font-bold text-neutral-900 text-truncate-2">
                          {post.title}
                        </span>
                        <span className="block text-xs text-neutral-600">
                          {post.readTime}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-600">No results found.</p>
              )}
            </div>
          ) : (
            <>
              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold text-neutral-900">
                  Recommended for you
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {posts.slice(0, 4).map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-16 border border-neutral-200 p-3 transition-colors hover:border-neutral-900"
                    >
                      <img
                        src={post.image}
                        alt=""
                        className="h-[60px] w-[80px] rounded-[10px] object-cover"
                      />
                      <span>
                        <span className="block text-sm font-bold text-neutral-900 text-truncate-2">
                          {post.title}
                        </span>
                        <span className="block text-xs text-neutral-600">
                          {post.readTime}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
