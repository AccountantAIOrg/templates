"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { formatPrice, products, type Product } from "@/lib/products";
import { ProductCard } from "./product-card";
import { SiteFooter } from "./site-footer";
import { useStore } from "./store-provider";

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart } = useStore();
  return (
    <>
      <main className="detail-page">
        <div className="detail-panel">
          <div className="detail-image"><Image src={product.image} alt={product.name} fill priority sizes="(max-width: 800px) 100vw, 50vw" /></div>
          <div className="detail-info">
            <p className="eyebrow">{product.category} collection</p>
            <h1>{product.name}</h1>
            <strong className="detail-price">{formatPrice(product.price)}</strong>
            <p className="detail-copy">{product.description}</p>
            <dl><div><dt>SKU:</dt><dd>{product.id}</dd></div><div><dt>Category:</dt><dd>{product.category}</dd></div></dl>
            <button type="button" className="black-button add-detail" onClick={() => addToCart(product)}><span>Add to cart</span><ShoppingCart size={18} /></button>
            <button type="button" className="wishlist-button"><Heart size={20} /> Add to wishlist</button>
          </div>
        </div>
        <section className="trending-section">
          <div className="section-heading"><h2>Trending Products</h2><Link href="/">View all</Link></div>
          <div className="product-grid compact">{products.slice(0, 4).map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
