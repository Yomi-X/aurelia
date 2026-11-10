import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";

const bodoniModa = Bodoni_Moda({
  variable: "--font-aurelia-heading",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-aurelia-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AURELIA | Beauty, Refined.",
    template: "%s | AURELIA",
  },
  description:
    "Discover luxury beauty and wellness at AURELIA, a refined beauty studio in Lekki, Lagos. Explore exceptional skincare, nail and wellness treatments.",
  keywords: [
    "AURELIA",
    "Luxury Beauty Studio",
    "Beauty and Wellness",
    "Spa in Lekki",
    "Skincare",
    "Nail Treatments",
  ],
  openGraph: {
    title: "AURELIA | Beauty, Refined.",
    description:
      "Discover luxury beauty and wellness at AURELIA, a refined beauty studio in Lekki, Lagos.",
    siteName: "AURELIA",
    type: "website",
    locale: "en_NG",
    url: "https://your-domain.com",
  },

  twitter: {
    card: "summary_large_image",
    title: "AURELIA | Beauty, Refined.",
    description:
      "Discover luxury beauty and wellness at AURELIA.",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <footer className="bg-plum px-6 py-16 text-center text-white">
          <h2 className="font-heading text-3xl">AURELIA</h2>

          <p className="mt-3 text-xs tracking-[0.3em] text-rose-gold">
            BEAUTY, REFINED.
          </p>

          <p className="mt-6 text-sm text-white/70">
            © 2026 AURELIA. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
