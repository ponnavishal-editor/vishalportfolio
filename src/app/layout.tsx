import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import PageStripes from "@/components/PageStripes";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const kugile = localFont({ src: "../../public/kugile.regular.ttf", variable: "--font-kugile", adjustFontFallback: false });
const runiga = localFont({ src: "../../public/runiga.regular.otf", variable: "--font-runiga", adjustFontFallback: "Times New Roman" });

export const metadata: Metadata = {
  title: { default: `${site.name}, ${site.role.toLowerCase()}`, template: `%s | ${site.name}` },
  description: "Retouching and graphic design for food, jewellery and fashion.",
};
export const viewport: Viewport = { themeColor: "#f4ecdc" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${kugile.variable} ${runiga.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Suspense><SmoothScroll /><PageStripes /></Suspense>
        {children}
      </body>
    </html>
  );
}
