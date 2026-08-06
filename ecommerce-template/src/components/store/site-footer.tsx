import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div><Link href="/" className="footer-logo">smart.</Link><p>Curated fashion essentials, seasonal favorites, and everyday staples in one place.</p></div>
        <div><h3>Latest posts</h3><p>Where Music Is Headed Next<br /><span>January 31, 2022</span></p><p>Sports Brand New Advertising Campaign<br /><span>January 31, 2022</span></p></div>
        <div><h3>Links</h3><Link href="/">Home</Link><Link href="/cart">Cart</Link><Link href="/orders">Order history</Link><Link href="/sign-in">Account</Link></div>
        <div><h3>Pay us with your trusted services</h3><Image src="/store/payment.webp" alt="Accepted payment services" width={288} height={52} /></div>
      </div>
    </footer>
  );
}
