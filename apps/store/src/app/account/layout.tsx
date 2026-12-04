import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "My account",
  description: "Manage your Solarex account and view your order history.",
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <PageShell>
      <main className="container page-content account-area">
        <div className="account-heading">
          <p className="eyebrow">YOUR SOLAREX ACCOUNT</p>
          <h1>My account</h1>
        </div>
        <nav className="account-nav" aria-label="Account navigation">
          <Link href="/account">Dashboard</Link>
          <Link href="/account/orders">Order history</Link>
          <Link href="/account/settings">Account settings</Link>
        </nav>
        {children}
      </main>
    </PageShell>
  );
}
