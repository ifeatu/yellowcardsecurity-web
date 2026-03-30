import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Yellow Card Security | CMMC Compliance for Defense Contractors",
  description:
    "Yellow Card Security helps defense contractors achieve CMMC compliance with expert consulting, gap assessments, and hands-on remediation support.",
  openGraph: {
    title: "Yellow Card Security | CMMC Compliance for Defense Contractors",
    description:
      "Expert CMMC consulting for defense contractors. Gap assessments, remediation, and audit-ready documentation.",
    type: "website",
    url: "https://yellowcardsecurity.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-bg text-text">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
