import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order history",
  description: "View order previews saved to your Solarex account.",
  robots: { index: false, follow: false },
};

export default function AccountOrdersLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
