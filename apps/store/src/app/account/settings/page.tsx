"use client";

import { UserProfile } from "@clerk/nextjs";

export default function AccountSettingsPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <section className="account-content">
        <h2>Account settings unavailable</h2>
        <p className="muted-copy">Authentication is not configured for this deployment.</p>
      </section>
    );
  }

  return (
    <section className="account-content">
      <h2>Account settings</h2>
      <p className="muted-copy">Manage your profile, email address, and sign-in security.</p>
      <div className="account-profile">
        <UserProfile routing="hash" />
      </div>
    </section>
  );
}
