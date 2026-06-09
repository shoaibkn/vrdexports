import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    template: "%s | VRD Exports Agra",
    default: "VRD Exports – Premium Footwear Manufacturer & Exporter",
  },
  description: "VRD Exports is a state-of-the-art footwear manufacturing and export house based in Agra, India, specializing in high-quality handcrafted leather shoes, boots, and casual footwear for global markets.",
  keywords: ["footwear manufacturer", "shoe exporter", "Agra leather shoes", "handcrafted leather shoes", "Chelsea boots", "VRD Exports Agra"],
  openGraph: {
    title: "VRD Exports – Premium Footwear Manufacturer & Exporter",
    description: "Agra's leading footwear design and manufacturing export house delivering high-end custom shoe production for global brands.",
    type: "website",
    locale: "en_US",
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
      <body className="min-h-full bg-background text-foreground selection:bg-neutral-800 selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
