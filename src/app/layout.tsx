import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Playfair_Display,
  DM_Sans,
} from "next/font/google";

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Satya Clinic | Family Healthcare",
  description:
    "Trusted family healthcare clinic with pathology and pharmacy services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
        ${playfair.variable}
        ${dmSans.variable}
        h-full
        antialiased
      `}
    >
      <body className="min-h-screen overflow-x-hidden font-body">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}