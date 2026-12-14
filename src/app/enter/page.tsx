"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteSections";
import { UnlockModal } from "@/components/UnlockModal";
import { ResultsEntryForm } from "@/components/ResultsEntryForm";

export default function EnterPage() {
  const [unlockOpen, setUnlockOpen] = useState(false);

  return (
    <>
      <SiteHeader onUnlock={() => setUnlockOpen(true)} />
      <main className="relative z-[1] mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-5 sm:py-12">
        <ResultsEntryForm onNeedUnlock={() => setUnlockOpen(true)} />
      </main>
      <SiteFooter />
      <UnlockModal open={unlockOpen} onClose={() => setUnlockOpen(false)} />
    </>
  );
}
