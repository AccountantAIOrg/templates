"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, LoaderCircle, LockKeyhole, PackageOpen } from "lucide-react";
import { formatPrice } from "@/lib/products";
import { useAuth } from "@/hooks/use-auth";
import { trpc } from "@/lib/trpc";
import { SiteFooter } from "./site-footer";

export function OrdersPage() {
  const { session, isLoading: isAuthLoading } = useAuth();
  const ordersQuery = trpc.orders.list.useQuery(undefined, {
    enabled: Boolean(session),
    retry: false,
  });
  const placed = useSearchParams().get("placed");
  const orders = ordersQuery.data || [];
  return (
    <>
      <main className="orders-page">
        <div className="page-heading"><p>Your account</p><h1>Order history</h1></div>
        {isAuthLoading ? (
          <div className="empty-cart"><LoaderCircle className="animate-spin" size={42} /><h2>Loading your account</h2></div>
        ) : !session ? (
          <div className="empty-cart"><LockKeyhole size={42} /><h2>Sign in to see your orders</h2><p>Order history is private to your account.</p><Link className="black-button" href="/sign-in?callbackUrl=/orders">Sign In</Link></div>
        ) : ordersQuery.isLoading ? (
          <div className="empty-cart"><LoaderCircle className="animate-spin" size={42} /><h2>Loading order history</h2></div>
        ) : ordersQuery.isError ? (
          <div className="empty-cart"><PackageOpen size={42} /><h2>Unable to load orders</h2><p>{ordersQuery.error.message}</p><button type="button" className="black-button" onClick={() => ordersQuery.refetch()}>Try again</button></div>
        ) : <>
        {placed && <div className="order-success"><CheckCircle2 /><div><strong>Order placed</strong><p>Your dummy order {placed} is now in order history.</p></div></div>}
        {!orders.length ? <div className="empty-cart"><PackageOpen size={42} /><h2>No orders yet</h2><p>Your completed dummy orders will appear here.</p><Link className="black-button" href="/">Start shopping</Link></div> :
          <div className="order-list">{orders.map((order) => <article className="order-card" key={order.id}>
            <header><div><span>Order</span><strong>{order.id}</strong></div><div><span>Placed</span><strong>{new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</strong></div><div><span>Total</span><strong>{formatPrice(order.totalCents / 100)}</strong></div><b>{order.status.toLowerCase()}</b></header>
            <div className="order-items">{order.items.map((line) => <Link href={`/product/${line.productId}`} key={line.id}><Image src={line.productImage} alt="" width={72} height={72} /><div><strong>{line.productName}</strong><span>Qty {line.quantity}</span></div><b>{formatPrice((line.unitPriceCents * line.quantity) / 100)}</b></Link>)}</div>
          </article>)}</div>}
        </>}
      </main>
      <SiteFooter />
    </>
  );
}
