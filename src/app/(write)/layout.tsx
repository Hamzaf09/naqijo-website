import type { Metadata } from "next";
import { plexSansArabic } from "@/fonts/ibm-plex-sans-arabic";
import "../globals.css";

export const metadata: Metadata = {
  title: "مقالات نقي الرابية",
  robots: { index: false, follow: false },
};

/** Staff-only shell for the simple article page (Arabic, RTL). */
export default function WriteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plexSansArabic.variable}>
      <body className="min-h-dvh bg-bg-subtle font-sans text-fg antialiased">{children}</body>
    </html>
  );
}
