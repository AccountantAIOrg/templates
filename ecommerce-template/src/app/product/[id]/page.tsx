import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/store/product-detail";
import { products } from "@/lib/products";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
