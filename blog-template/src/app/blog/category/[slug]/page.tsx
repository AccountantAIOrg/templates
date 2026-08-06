import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, categories, PAGE_SIZE } from "@/lib/blog-data";
import { Card11, SectionTitle } from "@/components/blog/post-cards";
import { Pagination } from "@/components/blog/pagination";
import { SidebarWidgets } from "@/components/blog/sidebar";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const current = Math.max(1, Number(pageParam) || 1);
  const filtered = posts.filter((p) => p.category === slug);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pagePosts = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <main>
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url(/assets/imgs/page/bg-archive1.png)" }}
        />
        <div className="container-page relative py-16 text-center lg:py-20">
          <div className="mb-3 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-card px-4 py-1.5">
              <span className="text-xs text-neutral-600">Home</span>
              <span className="text-neutral-300">/</span>
              <span className="text-xs font-medium text-neutral-900">
                {category.name}
              </span>
            </div>
          </div>
          <h1 className="mb-0 text-4xl font-bold text-foreground lg:text-5xl">
            {category.name}
          </h1>
          <p className="mt-3 mb-0 text-neutral-600">
            {category.count} articles in this collection
          </p>
        </div>
      </section>

      <section className="sec-padding overflow-hidden">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionTitle
                title={`${category.name} posts`}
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
                  <p className="mb-4 text-neutral-600">
                    No posts in this category yet.
                  </p>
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
                  basePath={`/blog/category/${slug}`}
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
