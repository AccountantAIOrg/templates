import { posts } from "@/lib/blog-data";
import { HeroSlider } from "@/components/blog/hero";
import { Card1, Card10, Card5, Card6, Card7, Card9, SectionTitle } from "@/components/blog/post-cards";
import { NewsletterBlock } from "@/components/blog/newsletter";
import { SidebarWidgets } from "@/components/blog/sidebar";
import { Pagination } from "@/components/blog/pagination";

const artStrip = [
  {
    title: "Breaking Down the Elements of a Masterpiece Painting",
    date: "16 Jul, 2026",
    image: "/assets/imgs/other/img-other-18.png",
    href: "/blog/minimalist-design",
  },
  {
    title: "The Revival of Classical Art in a Digital Age",
    date: "16 Jul, 2026",
    image: "/assets/imgs/other/img-other-19.png",
    href: "/blog/art-of-slowing-down",
  },
  {
    title: "Must-See Art Exhibitions Around the World This Year",
    date: "16 Jul, 2026",
    image: "/assets/imgs/other/img-other-20.png",
    href: "/blog/gallery-to-garment",
  },
  {
    title: "Fashion, Tips, Trends and Celebrity Style",
    date: "16 Jul, 2026",
    image: "/assets/imgs/other/img-other-19.png",
    href: "/blog/fashion-tips-trends",
  },
];

function ArtCarousel() {
  return (
    <section className="border-b border-neutral-200 bg-card py-4">
      <div className="container-page flex gap-5 overflow-x-auto pb-2 no-scrollbar">
        {artStrip.map((item) => (
          <article key={item.title} className="flex min-w-[240px] max-w-[350px] flex-1 items-center gap-[10px] rounded-16 border border-neutral-200 p-[14px]">
            <a href={item.href} className="card-img relative inline-grid shrink-0 overflow-hidden">
              <img
                src={item.image}
                alt=""
                className="aspect-[5/4] w-[110px] rounded-[10px] object-cover"
              />
            </a>
            <div className="flex-1">
              <h6 className="mb-2 text-sm font-bold leading-snug text-foreground text-truncate-2">
                <a href={item.href} className="hover:underline decoration-1 underline-offset-4">
                  {item.title}
                </a>
              </h6>
              <span className="text-xs text-neutral-600">{item.date} • 6 mins read</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function BottomCarousel() {
  return (
    <section className="sec-padding overflow-hidden">
      <div className="container-page">
        <div className="mb-8 flex items-center gap-5 overflow-x-auto pb-2 no-scrollbar">
          {artStrip.map((item) => (
            <article key={item.title} className="min-w-[280px] flex-1">
              <a href={item.href} className="card-img block overflow-hidden rounded-[10px]">
                <img
                  src={item.image}
                  alt=""
                  className="aspect-[5/4] w-full rounded-[10px] object-cover"
                />
              </a>
              <div className="pt-3">
                <h6 className="mb-2 text-sm font-bold leading-snug text-foreground text-truncate-2">
                  <a href={item.href} className="hover:underline decoration-1 underline-offset-4">
                    {item.title}
                  </a>
                </h6>
                <div className="flex items-center text-xs text-neutral-600">
                  <span>{item.date}</span>
                  <ul className="m-0 flex list-none items-center gap-1 ps-4">
                    <li>6 mins read</li>
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const featured = posts[4];
  const trendingSide = [posts[5], posts[6]];
  const trendingList = [posts[12], posts[13]];
  const latest = posts.slice(7, 14);

  return (
    <main>
      <HeroSlider />
      <ArtCarousel />

      {/* Top Trending */}
      <section className="pb-20">
        <div className="container-page">
          <SectionTitle
            title="Top Trending"
            subtitle="Today's Most Popular Stories"
            href="/blog"
            className="mb-4 mt-6"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <Card1 post={featured} />
            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                {trendingSide.map((post) => (
                  <Card5 key={post.slug} post={post} />
                ))}
              </div>
              <div className="mt-4 grid gap-4">
                {trendingList.map((post) => (
                  <Card6 key={post.slug} post={post} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest + sidebar */}
      <section className="overflow-hidden">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionTitle
                title="Latest"
                subtitle="Real-Time Updates That Matter"
                href="/blog"
                className="mb-4"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {latest.slice(0, 2).map((post) => (
                  <Card7 key={post.slug} post={post} />
                ))}
              </div>
              <div className="mt-4 grid gap-4">
                {latest.slice(2).map((post) => (
                  <Card9 key={post.slug} post={post} />
                ))}
              </div>
              <div className="mt-6 flex justify-center">
                <Pagination current={1} totalPages={6} />
              </div>
            </div>
            <div className="lg:col-span-4">
              <SidebarWidgets />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative pt-5">
        <div className="container-page flex justify-center py-14">
          <NewsletterBlock />
        </div>
      </section>

      <BottomCarousel />
    </main>
  );
}
