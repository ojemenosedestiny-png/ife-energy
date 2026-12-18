import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { StoreProvider } from "@/components/StoreProvider";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const clash = localFont({
  variable: "--font-clash",
  display: "swap",
  src: [
    { path: "./fonts/ClashDisplay-500.woff2", weight: "500" },
    { path: "./fonts/ClashDisplay-600.woff2", weight: "600" },
    { path: "./fonts/ClashDisplay-700.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url.includes("[") ? "http://localhost:3000" : site.url),
  title: { default: "Ifé Energy — Solar power stations & systems in Nigeria", template: "%s · Ifé Energy" },
  description: site.description,
  keywords: ["solar Nigeria", "power station", "solar inverter", "solar battery", "mini-grid", "Ifé Energy", "solar kits Lagos"],
  openGraph: {
    type: "website",
    siteName: "Ifé Energy",
    title: "Ifé Energy — Power that never sleeps",
    description: site.description,
    images: [{ url: "/images/students.webp", width: 1400, height: 1050, alt: "Students exploring Ifé power stations" }],
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ifé Energy",
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  areaServed: "NG",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${inter.variable} ${clash.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
          <StoreProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppButton />
          </StoreProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
