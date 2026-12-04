"use client";

import { UserProfile } from "@clerk/nextjs";

export default function AccountSettingsPage() {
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
