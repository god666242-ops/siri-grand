import "./globals.css";
import Script from "next/script";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { hotel, site } from "../site";
import Seo from "../components/Seo";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--fd", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--fb", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Siri Grand" },
  description: site.description,
  applicationName: hotel.full,
  category: "travel",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: hotel.full, title: site.title, description: site.description, locale: "en_IN", images: [{ url: site.ogImg, width: 1200, height: 630, alt: hotel.full }] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [site.ogImg] },
  robots: { index: true, follow: true },
  other: { "geo.region": "IN-AP", "geo.placename": hotel.city },
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0f2352" };

export default function Layout({ children }) {
  return (
    <html lang="en-IN" className="scroll-smooth scroll-pt-20">
      <head>
        <link rel="preconnect" href="https://cdn.purebook.in" crossOrigin="" />
      </head>
      <body className={`${display.variable} ${body.variable} bg-white font-fb text-[17px] leading-[1.65] text-ink antialiased`}>
        {children}
        <Seo hotel={hotel} site={site} />
        <Script src="https://cdn.purebook.in/engine.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
