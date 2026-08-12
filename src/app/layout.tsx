import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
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
  title: "Bus Driver Saloon — 90s & 2000s High Bass Bus Driver Bangers",
  description: "Bus Driver Saloon — 90s & 2000s High-Bass Bangers playing inside Haryana Roadways & Night Express Buses on Indian Highways.",
  applicationName: "Bus Driver Saloon",
  openGraph: {
    title: "Bus Driver Saloon",
    description: "90s & 2000s High-Bass Bangers playing inside Indian Express Buses.",
    siteName: "Bus Driver Saloon",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bus Driver Saloon",
    description: "90s & 2000s High-Bass Bangers playing inside Indian Express Buses.",
  },
  icons: {
    icon: "/Wine Bottle Sticker in Orange Maroon Bold Style.png",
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
      <body className="min-h-full flex flex-col bg-black text-white font-sans selection:bg-amber-400 selection:text-black">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
