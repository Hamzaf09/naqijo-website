import type { Viewport } from "next";
import { plexSansArabic } from "@/fonts/ibm-plex-sans-arabic";
import "../globals.css";

export const viewport: Viewport = { themeColor: "#0e3a5c" };

/** Standalone shell: a business card has no site header, footer or theme toggle. */
export default function CardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plexSansArabic.variable}>
      <body>{children}</body>
    </html>
  );
}
