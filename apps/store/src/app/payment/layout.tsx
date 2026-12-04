import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment preview",
  description: "Review your Solarex checkout preview. Online payment is not currently enabled.",
  robots: { index: false, follow: false },
};

export default function PaymentLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
