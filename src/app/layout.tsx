import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "India–NZ import screening | tariffs, landed cost, compliance",
  description:
    "Shortlist India-sourced SKUs for New Zealand: indicative tariffs and FTA modelling, landed cost calculators, MPI and GST cues, shelf competition framing. Screening only; not customs or legal advice.",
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
        <SiteChrome>{children}</SiteChrome>
        {/* impeccable-live-start */}
        <script src="http://localhost:8400/live.js" />
        {/* impeccable-live-end */}
      </body>
    </html>
  );
}
