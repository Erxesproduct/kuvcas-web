import type { Metadata } from "next";
import { Manrope, Oswald, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KUVCAS — Бусдаас өөр бай | Streetwear & Dark Luxury Mongolia",
  description:
    "KUVCAS — Өдөр тутмын тав тух, өвөрмөц хэв маяг. Малгайтай цамц, футболка, карго өмд, гадуур хувцас, мөнгөлөг гоёл чимэглэл. Peace Mall 6F & Tara Center 2F.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mn"
      className={`${manrope.variable} ${oswald.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.zochil.shop" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.zochil.shop" />
      </head>
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
        </StoreProvider>
      </body>
    </html>
  );
}
