import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { JsonLd } from "@/components/ui/json-ld";
import { siteConfig } from "@/lib/config";
import { siteGraph } from "@/lib/structured-data";

// The font is bundled in app/fonts so builds never depend on Google Fonts.
const schibsted = localFont({
  src: "./fonts/schibsted-grotesk-latin.woff2",
  weight: "400 900",
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Training, coaching and wellness for women`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // "./" means the address of the page itself.
  alternates: { canonical: "./" },
  openGraph: {
    url: "./",
    locale: "en_NG",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1a2e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={schibsted.variable}>
      <body>
        <JsonLd data={siteGraph} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
        <ScrollToTop />
      </body>
    </html>
  );
}
