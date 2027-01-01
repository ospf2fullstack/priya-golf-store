import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Petite Pelican | Junior Girls Golf Apparel",
  description:
    "Golf clothes that tell your story. Sample Shopify-style storefront for Petite Pelican junior girls golf apparel.",
  applicationName: "Petite Pelican",
  keywords: [
    "Petite Pelican",
    "junior golf apparel",
    "girls golf clothes",
    "junior golf bags",
    "South Louisiana golf",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-navy">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
