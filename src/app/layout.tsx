import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CapsuleHub — Save Anything. Find Everything.",
  description:
    "The AI-powered browser extension that saves, tags, and summarizes your web content. Never lose an idea again.",
  keywords: ["browser extension", "AI", "productivity", "web clipper", "note taking", "knowledge management"],
  openGraph: {
    title: "CapsuleHub — Save Anything. Find Everything.",
    description: "The AI-powered browser extension that saves, tags, and summarizes your web content.",
    url: "https://capsulehub.dev",
    siteName: "CapsuleHub",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CapsuleHub — Save Anything. Find Everything.",
    description: "The AI-powered browser extension that saves, tags, and summarizes your web content.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
