import Link from "next/link";
import { notFound } from "next/navigation";
import { authors, posts, formatDate } from "@/lib/blog-data";
import { Card11, SectionTitle } from "@/components/blog/post-cards";
import { Pagination } from "@/components/blog/pagination";
import { SidebarWidgets } from "@/components/blog/sidebar";
import {
  BehanceIcon,
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/blog/icons";

export default async function AuthorPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { id } = await params;
  const { page: pageParam } = await searchParams;
  const author = authors.find((a) => a.id === id);
  if (!author) notFound();

  const current = Math.max(1, Number(pageParam) || 1);
  const filtered = posts.filter((p) => p.author === id);
  const totalPages = Math.max(1, Math.ceil(filtered.length / 8));
  const pagePosts = filtered.slice((current - 1) * 8, current * 8);

  return (
    <main>
      <section className="border-b border-neutral-200 bg-card">
        <div className="container-page py-14">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <img
              src={author.avatar}
              alt={author.name}
              className="h-32 w-32 shrink-0 rounded-full object-cover"
            />
            <div className="flex-1">
              <p className="mb-1 text-xs font-medium tracking-wide text-neutral-500 uppercase">
                {author.role}
              </p>
              <h1 className="mb-2 text-3xl font-bold text-foreground lg:text-4xl">
                {author.name}
              </h1>
              <p className="mb-0 max-w-xl text-sm text-neutral-600">{author.bio}</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-card p-2">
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
      </section>

      <section className="sec-padding overflow-hidden">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionTitle
                title={`Posts by ${author.name}`}
                href="/blog"
                className="mb-4"
              />
              {pagePosts.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {pagePosts.map((post) => (
                    <Card11 key={post.slug} post={post} />
                  ))}
                </div>
              ) : (
                <div className="rounded-16 border border-neutral-200 bg-card p-10 text-center">
                  <p className="mb-4 text-neutral-600">No posts published yet.</p>
                  <Link
                    href="/blog"
                    className="inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white"
                  >
                    View all posts
                  </Link>
                </div>
              )}
              <div className="mt-6 flex justify-center">
                <Pagination
                  current={current}
                  totalPages={totalPages}
                  basePath={`/blog/author/${id}`}
                />
              </div>
            </div>
            <div className="lg:col-span-4">
              <SidebarWidgets />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
