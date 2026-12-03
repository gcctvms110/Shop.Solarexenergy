import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shop.solarexenergy.pk"),
  title: { default: "Solarex Energy Store", template: "%s | Solarex Energy" },
  description: "Browse solar batteries and hybrid inverters from Solarex Energy.",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
