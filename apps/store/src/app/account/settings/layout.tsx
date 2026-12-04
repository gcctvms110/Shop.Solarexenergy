import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account settings",
  description: "Manage your Solarex profile and account security settings.",
  robots: { index: false, follow: false },
};

export default function AccountSettingsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
