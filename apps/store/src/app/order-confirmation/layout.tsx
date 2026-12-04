import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order preview confirmation",
  description: "View the details of your Solarex order preview.",
  robots: { index: false, follow: false },
};

export default function OrderConfirmationLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
