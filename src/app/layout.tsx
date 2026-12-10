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
  title: "KUVCAS — NOT MADE TO BLEND IN | Underground Luxury Streetwear Mongolia",
  description:
    "KUVCAS — FOR DAILY WEAR. BUILT WITH CARE. Dark streetwear hoodies, graphic tees, cargo pants, puffer outerwear, and silver accessories in Ulaanbaatar (Peace Mall & Tara Center).",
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
