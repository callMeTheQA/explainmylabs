import type { Metadata, Viewport } from "next";
import { Figtree, Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ExplainMyLabs — Explain blood test & lab results in plain English",
  description:
    "Confused by HIGH / LOW flags on your blood test? Paste or upload your lab panel and get a calm, plain-English educational review — what’s looking okay, what’s flagged, and questions for your doctor. From $6.99. Not medical advice.",
  keywords: [
    "explain blood test results",
    "lab results explained",
    "blood work plain English",
    "CBC explained",
    "understand lab report",
    "ExplainMyLabs",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e7f1f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0b171a" },
  ],
};

const themeBootScript = `
(() => {
  try {
    const key = "explainmylabs-theme";
    const stored = localStorage.getItem(key);
    const preference = stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
    const resolved = preference === "system"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : preference;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themePreference = preference;
    document.documentElement.style.colorScheme = resolved;
  } catch (_) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${figtree.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
