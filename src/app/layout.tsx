import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

const manrope = localFont({
  src: "./fonts/Manrope-latin.woff2",
  weight: "400 800",
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InsuraCore — Local and Affordable Insurance for All of Life's Needs",
  description:
    "Get cover for your home, auto, life, and business with our straightforward insurance from top-rated carriers and dedicated local advisors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-w-0 bg-white text-black antialiased selection:bg-[#36CE5D]/30 selection:text-black">
        <Header />
        <main className="w-full min-w-0 overflow-x-clip">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
