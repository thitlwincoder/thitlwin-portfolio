import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Grain } from "@/components/grain";
import { Nav, SkipLink } from "@/components/nav";
import { site } from "@/content/site";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Thit Lwin Soe — Senior Flutter Developer in Myanmar",
    template: "%s — Thit Lwin Soe",
  },
  description:
    "Portfolio of Thit Lwin Soe, a senior Flutter developer in Myanmar with five years of mobile, desktop and web apps — including the ThitKhet Reader and the Momiyuri JLPT platform.",
  applicationName: site.name,
  authors: [{ name: site.name, url: site.github }],
  keywords: [
    "Thit Lwin Soe",
    "portfolio",
    "Flutter developer",
    "Dart",
    "Myanmar developer",
    "Kotlin",
    "Next.js",
    "on-device ML",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Thit Lwin Soe — Senior Flutter Developer",
    description:
      "Five years of shipping Flutter apps for learning, music, food and restaurants — plus an offline-first ebook reader and a JLPT platform written in Myanmar.",
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thit Lwin Soe — Senior Flutter Developer",
    description:
      "Five years of shipping Flutter apps for learning, music, food and restaurants — plus an offline-first ebook reader and a JLPT platform written in Myanmar.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0b0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${jetbrains.variable}`}
    >
      <body>
        <div id="top" />
        <SkipLink />
        <Nav />
        {children}
        <Footer />
        <Grain />
      </body>
    </html>
  );
}
