import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Sage  — Full Stack Engineer",
  description:
    "Full stack engineer specialising in NestJS, Next.js, and TypeScript. HNG XIV top performer — FE & BE tracks. Based in Lagos, Nigeria.",
  metadataBase: new URL("https://sage-ali.vercel.app"),
  openGraph: {
    title: "Sage  — Full Stack Engineer",
    description:
      "Full stack engineer specialising in NestJS, Next.js, and TypeScript. HNG XIV top performer — FE & BE tracks.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary",
    title: "Sage  — Full Stack Engineer",
    description:
      "Full stack engineer specialising in NestJS, Next.js, and TypeScript. HNG XIV top performer.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
