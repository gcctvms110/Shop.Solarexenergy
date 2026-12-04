import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your delivery details for the Solarex order preview.",
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
