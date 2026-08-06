import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPost,
  authorById,
  categoryBySlug,
  formatDateLong,
  relatedPosts,
  posts,
} from "@/lib/blog-data";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BehanceIcon,
  CommentIcon,
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/blog/icons";
import { NewsletterBlock } from "@/components/blog/newsletter";
import { CategoryBadge, Card11 } from "@/components/blog/post-cards";
import { AuthorCard, WeeklyTrending } from "@/components/blog/sidebar";

const mockComments = [
  {
    name: "Tromas H. Hendson",
    avatar: "/assets/imgs/template/author/author-11.png",
    date: "16 Jul, 2026",
    text: "Variations in the floor plan, window location, and interstitial outdoor spaces enhance this balance of private and public life.",
  },
  {
    name: "Rosalina D.",
    avatar: "/assets/imgs/template/author/author-12.png",
    date: "16 Jul, 2026",
    text: "Variations in the floor plan, window location, and interstitial outdoor spaces enhance this balance of private and public life.",
  },
  {
    name: "Miranda H. Halim",
    avatar: "/assets/imgs/template/author/author-13.png",
    date: "16 Jul, 2026",
    text: "Variations in the floor plan, window location, and interstitial outdoor spaces enhance this balance of private and public life.",
  },
];

function Blockquote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="relative my-8 rounded-16 border border-neutral-200 bg-neutral-50 px-8 py-6">
      <span
        aria-hidden
        className="pointer-events-none absolute top-4 left-5 text-5xl leading-none text-neutral-300 select-none"
      >
        &ldquo;
      </span>
      <p className="mb-0 ps-6 text-xl font-medium text-neutral-900">
        {children}
      </p>
    </blockquote>
  );
}

export default async function SinglePostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = authorById(post.author);
  const cat = categoryBySlug(post.category);
  const related = relatedPosts(post, 3);
  const neighbors = (() => {
    const idx = posts.findIndex((p) => p.slug === post.slug);
    return {
      prev: idx > 0 ? posts[idx - 1] : null,
      next: idx < posts.length - 1 ? posts[idx + 1] : null,
    };
  })();

  return (
    <main>
      {/* Breadcrumb */}
      <section className="border-b border-neutral-100 bg-card">
        <div className="container-page flex flex-wrap items-center gap-2 py-4">
          <Link href="/" className="text-xs text-neutral-600 hover:text-neutral-900">
            Home
          </Link>
          <span className="text-neutral-300">/</span>
          <Link
            href={`/blog/category/${cat.slug}`}
            className="text-xs text-neutral-600 hover:text-neutral-900"
          >
            {cat.name}
          </Link>
          <span className="text-neutral-300">/</span>
          <span className="text-xs text-neutral-900">{post.title}</span>
        </div>
      </section>

      <section className="pb-70 overflow-hidden">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Main article */}
            <article className="lg:col-span-8">
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <CategoryBadge category={post.category} />
                <span className="text-xs text-neutral-600">{post.readTime}</span>
              </div>

              <h1 className="mt-3 mb-0 text-3xl font-bold leading-tight text-foreground lg:text-4xl">
                {post.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-neutral-200 pb-5">
                <Link href={`/blog/author/${author.id}`} className="flex items-center gap-2">
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-foreground">
                    {author.name}
                  </span>
                </Link>
                <span className="text-xs text-neutral-600">{formatDateLong(post.date)}</span>
                <span className="flex items-center gap-1 text-xs text-neutral-600">
                  <CommentIcon className="h-4 w-4" />
                  {post.comments} Comments
                </span>
              </div>

              <img
                src={post.image}
                alt={post.title}
                className="my-6 w-full rounded-[8px] object-cover"
              />

              {/* Content */}
              <div className="space-y-5">
                {post.content.map((block, i) => {
                  switch (block.type) {
                    case "p":
                      return (
                        <p key={i} className="m-0 text-[15px] leading-7 text-neutral-700">
                          {block.text}
                        </p>
                      );
                    case "h2":
                      return (
                        <h2 key={i} className="mb-0 mt-8 text-2xl font-bold text-foreground">
                          {block.text}
                        </h2>
                      );
                    case "quote":
                      return (
                        <Blockquote key={i}>
                          {block.text}
                          {block.cite && (
                            <span className="mt-2 block text-sm font-medium text-neutral-600">
                              — {block.cite}
                            </span>
                          )}
                        </Blockquote>
                      );
                    case "list":
                      return (
                        <ul key={i} className="m-0 list-none space-y-2 p-0">
                          {block.items.map((item, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-3 text-[15px] leading-7 text-neutral-700"
                            >
                              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-900" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      );
                    default:
                      return null;
                  }
                })}
              </div>

              {/* Tags + share */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-6">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog?q=${tag}`}
                      className="tag-item px-3"
                    >
                      <span className="text-sm">{tag}</span>
                    </Link>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <a href="#" aria-label="Share on Facebook" className="social-icon border border-neutral-200 bg-card">
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="Share on Twitter" className="social-icon border border-neutral-200 bg-card">
                    <TwitterIcon className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="Share on LinkedIn" className="social-icon border border-neutral-200 bg-card">
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                  <a href="#" aria-label="Share on Behance" className="social-icon border border-neutral-200 bg-card">
                    <BehanceIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Prev / next */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {neighbors.prev ? (
                  <Link
                    href={`/blog/${neighbors.prev.slug}`}
                    className="group flex flex-col gap-2 rounded-16 border border-neutral-200 bg-card p-5 transition-colors hover:border-neutral-900"
                  >
                    <span className="flex items-center gap-2 text-xs text-neutral-600">
                      <ArrowLeftIcon className="h-4 w-4" />
                      Previous
                    </span>
                    <span className="text-sm font-bold text-foreground text-truncate-2 group-hover:underline">
                      {neighbors.prev.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {neighbors.next ? (
                  <Link
                    href={`/blog/${neighbors.next.slug}`}
                    className="group flex flex-col items-end gap-2 rounded-16 border border-neutral-200 bg-card p-5 text-right transition-colors hover:border-neutral-900"
                  >
                    <span className="flex items-center gap-2 text-xs text-neutral-600">
                      Next
                      <ArrowRightIcon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-bold text-foreground text-truncate-2 group-hover:underline">
                      {neighbors.next.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
              </div>

              {/* Subscribe */}
              <div className="mt-8">
                <NewsletterBlock compact />
              </div>

              {/* Comment form */}
              <div className="mt-8">
                <h4 className="mb-5 pt-3 text-2xl font-bold text-foreground">
                  Leave a comment
                </h4>
                <form className="grid gap-3 sm:grid-cols-2">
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
                  <textarea
                    placeholder="Your comment"
                    rows={4}
                    className="w-full rounded-2xl border border-neutral-200 bg-card px-5 py-3 text-sm text-neutral-600 outline-none focus:border-neutral-900 sm:col-span-2"
                  />
                  <button
                    type="submit"
                    className="h-12 w-fit rounded-full bg-neutral-900 px-8 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
                  >
                    Post Comment
                  </button>
                </form>
              </div>

              {/* Comments */}
              <div className="mt-10">
                <h4 className="mb-5 pt-3 text-2xl font-bold text-foreground">
                  Comments
                </h4>
                <div className="flex flex-col gap-5">
                  {mockComments.map((c) => (
                    <div key={c.name} className="flex gap-4">
                      <img
                        src={c.avatar}
                        alt={c.name}
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                      />
                      <div className="flex-1 rounded-16 border border-neutral-200 bg-card p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h6 className="mb-0 text-base font-bold text-foreground">
                            {c.name}
                          </h6>
                          <span className="text-xs text-neutral-500">{c.date}</span>
                        </div>
                        <p className="my-3 text-sm text-neutral-600">{c.text}</p>
                        <button
                          type="button"
                          className="rounded-lg bg-neutral-200 px-3 py-2 text-xs text-neutral-600 transition-colors hover:text-neutral-900"
                        >
                          Reply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <AuthorCard />
              <WeeklyTrending />
              <div className="mt-5">
                <NewsletterBlock compact />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related posts */}
      <section className="border-t border-neutral-200 bg-card sec-padding">
        <div className="container-page">
          <h3 className="mb-6 text-2xl font-bold text-foreground">Related posts</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((post) => (
              <Card11 key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
