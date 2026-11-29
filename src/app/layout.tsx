import type { Metadata } from "next";
import { Hanken_Grotesk, Italiana } from "next/font/google";
import "./globals.css";
import { meta } from "../../content/site";
import { Analytics } from "@vercel/analytics/react";
import { Texture } from "@/components/story/Texture";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Italiana({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${meta.name} — ${meta.title}`,
  description: meta.tagline,
  keywords: [
    "Basel BaderEddin",
    "Industrial Engineering",
    "RIT Dubai",
    "operations research",
    "quantitative finance",
    "systems engineering",
  ],
  openGraph: {
    title: `${meta.name} — ${meta.title}`,
    description: meta.tagline,
    url: meta.siteUrl,
    siteName: meta.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${meta.name} — ${meta.title}`,
    description: meta.tagline,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <Texture />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
