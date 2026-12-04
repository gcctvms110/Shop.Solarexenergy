import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shop.solarexenergy.com"),
  title: { default: "Solarex Energy Store", template: "%s | Solarex Energy" },
  description: "Browse solar batteries and hybrid inverters from Solarex Energy.",
  openGraph: {
    type: "website",
    siteName: "Solarex Energy",
    locale: "en_PK",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

  return (
    <html lang="en">
      <body>
        {publishableKey ? (
          <ClerkProvider publishableKey={publishableKey}>{children}</ClerkProvider>
        ) : children}
      </body>
    </html>
  );
}
