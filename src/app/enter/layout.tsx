import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enter lab results",
  description:
    "Enter blood markers and reference ranges after unlocking ExplainMyLabs for a guided educational review.",
  alternates: { canonical: "/enter" },
  robots: { index: false, follow: true },
};

export default function EnterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
