import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "East Properties | Luxury Real Estate in Nairobi",
    template: "%s | East Properties",
  },
  description:
    "East Properties is a premier Nairobi-based property agency specialising in residential and commercial listings across prime Nairobi neighbourhoods.",
  openGraph: {
    title: "East Properties | Luxury Real Estate in Nairobi",
    description:
      "Premier property agency in Nairobi. Find your dream home in Lavington, Kilimani, Karen, and more.",
    url: "https://eastproperties.co.ke",
    siteName: "East Properties",
    locale: "en_KE",
    type: "website",
  },
  keywords: [
    "Nairobi real estate",
    "property for rent Nairobi",
    "property for sale Nairobi",
    "Lavington apartments",
    "Kilimani rentals",
    "Karen homes",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
