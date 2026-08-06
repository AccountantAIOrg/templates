"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LogOut, Package, Search, ShoppingCart, UserRound } from "lucide-react";
import { useStore } from "./store-provider";
import { formatPrice } from "@/lib/products";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function StoreHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { cartCount, subtotal } = useStore();
  const { session, isLoading, signOut, isSigningOut } = useAuth();
  if (pathname.startsWith("/sign-") || pathname === "/forgot-password") return null;

  const query = searchParams.get("q") || "";
  return (
    <header className="store-header">
      <div className="store-header-inner">
        <Link href="/" className="store-logo" aria-label="Smart store home">smart.</Link>
        <form action="/" method="get" className="store-search">
          <button type="submit" aria-label="Submit search"><Search size={17} /></button>
          <input name="q" defaultValue={query} placeholder="Search for products" aria-label="Search for products" />
        </form>
        <nav className="store-actions" aria-label="Store navigation">
          {isLoading ? (
            <span className="account-loading" aria-label="Loading account" />
          ) : session ? (
            <DropdownMenu>
              <DropdownMenuTrigger render={<button type="button" className="account-link" />}>
                <UserRound size={21} />
                <span>{session.user.name || "Account"}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <span className="account-menu-name">{session.user.name || "Account"}</span>
                    <span className="account-menu-email">{session.user.email}</span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/orders")}>
                    <Package className="mr-2 size-4" /> Order history
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled={isSigningOut} onClick={() => signOut()}>
                    <LogOut className="mr-2 size-4" /> {isSigningOut ? "Signing out..." : "Sign out"}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="auth-links">
              <Link href="/sign-in" className="sign-in-link">Sign In</Link>
              <Link href="/sign-up" className="sign-up-link">Sign Up</Link>
            </div>
          )}
          <Link href="/cart" className="cart-link" aria-label={`Cart with ${cartCount} items`}>
            <ShoppingCart size={18} /><span>{formatPrice(subtotal)}</span>
            {cartCount > 0 && <b>{cartCount}</b>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
