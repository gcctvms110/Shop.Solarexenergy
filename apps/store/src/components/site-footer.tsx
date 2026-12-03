import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link className="brand footer-brand" href="/">
            <span className="brand-symbol">S</span>
            <span>SOLAREX<small>ENERGY</small></span>
          </Link>
          <p>Solar panels, inverters and batteries for your energy needs.</p>
        </div>
        <div className="footer-links">
          <Link href="/products">Shop products</Link>
          <Link href="/compare">Compare</Link>
          <Link href="/cart">Your cart</Link>
          <Link href="/sign-in">Account</Link>
        </div>
        <p className="footer-demo">Frontend preview only. Orders, accounts and payments are not connected.</p>
      </div>
    </footer>
  );
}
