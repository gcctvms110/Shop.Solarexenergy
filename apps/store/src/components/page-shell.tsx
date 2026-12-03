import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { StoreHeader } from "@/components/store-header";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <StoreHeader />
      {children}
      <SiteFooter />
    </>
  );
}
