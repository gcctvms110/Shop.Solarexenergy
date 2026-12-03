import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shop.solarexenergy.com"),
  title: { default: "Solar Panels & Batteries | Solarex Energy", template: "%s | Solarex Energy" },
  description: "Explore solar energy products and request a quote from Solarex Energy.",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
