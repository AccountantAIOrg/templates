"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "./product-card";
import { SiteFooter } from "./site-footer";

const slides = [
  { image: "/store/banner-1.webp", title: "Outware Picks" },
  { image: "/store/banner-2.webp", title: "Seasonal Offers" },
  { image: "/store/banner-3.webp", title: "Best for men" },
];

export function StoreHome() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase().trim() || "";
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const visibleProducts = useMemo(
    () => products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query)),
    [query],
  );
  const current = slides[slide];

  return (
    <>
      <main>
        <section className="hero-carousel" aria-label="Seasonal collections">
          <Image src={current.image} alt="Fashion collection" fill priority sizes="100vw" />
          <div className="hero-content">
            <h1>{current.title}</h1>
            <p>Stock up on sportswear and limited edition collections on our awesome mid-season sale.</p>
            <div><button type="button" className="light-button">Find out more</button><a href="#products" className="light-button">Shop Now</a></div>
          </div>
          <button className="carousel-arrow left" type="button" aria-label="Previous slide" onClick={() => setSlide((slide - 1 + slides.length) % slides.length)}><ChevronLeft /></button>
          <button className="carousel-arrow right" type="button" aria-label="Next slide" onClick={() => setSlide((slide + 1) % slides.length)}><ChevronRight /></button>
        </section>
        <section id="products" className="product-section">
          {query && <div className="results-heading"><h2>Search results</h2><p>{visibleProducts.length} items for &quot;{query}&quot;</p></div>}
          {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>No products found</h2><p>Try a broader product name or category.</p></div>}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
