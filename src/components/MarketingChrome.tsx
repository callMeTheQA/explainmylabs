"use client";

import { useState, type ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteSections";
import { UnlockModal } from "@/components/UnlockModal";

export function MarketingChrome({ children }: { children: ReactNode }) {
  const [unlockOpen, setUnlockOpen] = useState(false);

  return (
    <>
      <SiteHeader onUnlock={() => setUnlockOpen(true)} />
      {children}
      <SiteFooter />
      <UnlockModal open={unlockOpen} onClose={() => setUnlockOpen(false)} />
    </>
  );
}
