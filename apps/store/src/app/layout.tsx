import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shop.solarexenergy.pk"),
  title: { default: "Solarex Energy Store", template: "%s | Solarex Energy" },
  description: "Browse solar batteries and hybrid inverters from Solarex Energy.",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ClerkProvider>{children}</ClerkProvider></body></html>;
}
