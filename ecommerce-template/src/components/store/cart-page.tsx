"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { toast } from "sonner";
import { formatPrice, products } from "@/lib/products";
import { useAuth } from "@/hooks/use-auth";
import { trpc } from "@/lib/trpc";
import { SiteFooter } from "./site-footer";
import { useStore } from "./store-provider";

export function CartPage() {
  const router = useRouter();
  const { session, isLoading: isAuthLoading } = useAuth();
  const utils = trpc.useUtils();
  const { cart, subtotal, updateQuantity, removeFromCart, resetCart } = useStore();
  const createOrder = trpc.orders.create.useMutation({
    onSuccess: async (order) => {
      resetCart();
      await utils.orders.list.invalidate();
      router.push(`/orders?placed=${order.id}`);
    },
    onError: (error) => {
      if (error.data?.code === "UNAUTHORIZED") {
        router.push("/sign-in?callbackUrl=/cart");
        return;
      }
      toast.error(error.message);
    },
  });
  const checkout = () => {
    if (!session) {
      router.push("/sign-in?callbackUrl=/cart");
      return;
    }
    createOrder.mutate({ items: cart });
  };

  return (
    <>
      <main className="cart-page">
        <div className="page-heading"><p>Your bag</p><h1>Cart</h1></div>
        {!cart.length ? (
          <div className="empty-cart"><ShoppingBag size={42} /><h2>Your cart is empty</h2><p>Explore the collection and add something you love.</p><Link className="black-button" href="/">Continue shopping</Link></div>
        ) : (
          <>
            <div className="cart-table-head"><span>Product</span><span>Quantity</span><span>Subtotal</span></div>
            <div className="cart-lines">
              {cart.map((line) => {
                const product = products.find((item) => item.id === line.productId)!;
                return <div className="cart-line" key={line.productId}>
                  <button type="button" className="icon-button" aria-label={`Remove ${product.name}`} onClick={() => removeFromCart(product.id)}><X size={19} /></button>
                  <Link href={`/product/${product.id}`} className="cart-product"><Image src={product.image} alt="" width={82} height={82} /><strong>{product.name}</strong></Link>
                  <div className="quantity-control"><button type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(product.id, line.quantity - 1)}><Minus size={16} /></button><span>{line.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(product.id, line.quantity + 1)}><Plus size={16} /></button></div>
                  <strong className="line-total">{formatPrice(product.price * line.quantity)}</strong>
                </div>;
              })}
            </div>
            <button className="reset-button" type="button" onClick={resetCart}>reset cart</button>
            <section className="cart-totals">
              <h2>Cart Totals</h2>
              <div><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div><span>Shipping</span><span>{formatPrice(20)}</span></div>
              <div className="total-row"><span>Total</span><strong>{formatPrice(subtotal + 20)}</strong></div>
              <button type="button" className="black-button checkout-button" disabled={isAuthLoading || createOrder.isPending} onClick={checkout}>
                {createOrder.isPending ? "Placing order..." : session ? "Place dummy order" : "Sign in to place order"}
              </button>
              <p>{session ? "No payment required. This order will be saved to your account." : "You must sign in before placing an order."}</p>
            </section>
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
