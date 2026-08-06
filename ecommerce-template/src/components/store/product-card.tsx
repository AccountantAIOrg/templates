"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { discountFor, formatPrice, type Product } from "@/lib/products";
import { useStore } from "./store-provider";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  return (
    <article className="product-card">
      <Link href={`/product/${product.id}`} className="product-image-wrap">
        <Image src={product.image} alt={product.name} fill priority={product.id <= 4} sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 25vw" />
        {product.isNew && <span className="new-pill">New Arrival</span>}
      </Link>
      <div className="product-card-body">
        <Link href={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-price-row">
          <span className="discount-pill">{discountFor(product)}% off</span>
          <span className="old-price">{formatPrice(product.originalPrice)}</span>
          <strong>{formatPrice(product.price)}</strong>
        </div>
        <div className="product-card-actions">
          <button type="button" className="orange-button" onClick={() => addToCart(product)}>add to cart</button>
          <span className="stars" aria-label={`${product.rating} out of 5 stars`}>
            {Array.from({ length: product.rating }).map((_, index) => <Star key={index} size={16} fill="currentColor" />)}
          </span>
        </div>
      </div>
    </article>
  );
}
