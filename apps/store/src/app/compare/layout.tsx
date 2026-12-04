import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare solar products",
  description: "Compare listed prices and specifications for Solarex solar batteries and hybrid inverters.",
  alternates: { canonical: "/compare" },
  robots: { index: false, follow: false },
};

export default function CompareLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
