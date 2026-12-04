"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";

function ClerkAccountDashboard() {
  const { isLoaded, user } = useUser();

  return (
    <section className="account-content">
      <h2>{isLoaded ? `Welcome${user?.firstName ? `, ${user.firstName}` : ""}` : "Welcome"}</h2>
      <p className="muted-copy">Manage your profile and keep track of your order previews.</p>
      <div className="account-card-grid">
        <Link className="account-card" href="/account/orders">
          <span className="account-card-icon" aria-hidden="true">01</span>
          <strong>Order history</strong>
          <span>Review orders saved to your account.</span>
          <span className="text-link">View order history →</span>
        </Link>
        <Link className="account-card" href="/account/settings">
          <span className="account-card-icon" aria-hidden="true">02</span>
          <strong>Account settings</strong>
          <span>Update your profile and sign-in details.</span>
          <span className="text-link">Manage account →</span>
        </Link>
      </div>
      <p className="account-preview-note">Until a payment provider is connected, saved orders are marked as previews and are not confirmed purchases.</p>
    </section>
  );
}

export default function AccountDashboardPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <section className="account-content">
        <h2>Account unavailable</h2>
        <p className="muted-copy">Authentication is not configured for this deployment.</p>
      </section>
    );
  }

  return <ClerkAccountDashboard />;
}
