import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Inter_Tight,
  JetBrains_Mono,
  Noto_Sans_Myanmar,
} from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Grain } from "@/components/grain";
import { Nav, SkipLink } from "@/components/nav";
import { LangProvider } from "@/lib/i18n";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const notoMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar", "latin"],
  variable: "--font-noto-myanmar",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Thit Lwin — Software for the way we read, learn & remember",
    template: "%s — Thit Lwin",
  },
  description:
    "Portfolio of Thit Lwin, a software builder in Myanmar: an offline-first, Myanmar-first ebook reader and a JLPT learning platform written in Myanmar.",
  applicationName: "Thit Lwin",
  authors: [{ name: "Thit Lwin", url: "https://github.com/thitlwincoder" }],
  keywords: [
    "Thit Lwin",
    "portfolio",
    "Myanmar developer",
    "Flutter",
    "Kotlin",
    "Next.js",
    "on-device ML",
  ],
  openGraph: {
    type: "website",
    siteName: "Thit Lwin",
    title: "Thit Lwin — Software for the way we read, learn & remember",
    description:
      "An offline-first, Myanmar-first ebook reader and a JLPT learning platform written in Myanmar.",
    url: "/",
    locale: "en_US",
    alternateLocale: "my_MM",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thit Lwin — Software for the way we read, learn & remember",
    description:
      "An offline-first, Myanmar-first ebook reader and a JLPT learning platform written in Myanmar.",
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
      className={`${instrument.variable} ${interTight.variable} ${jetbrains.variable} ${notoMyanmar.variable}`}
    >
      <body>
        <LangProvider>
          <div id="top" />
          <SkipLink />
          <Nav />
          {children}
          <Footer />
          <Grain />
        </LangProvider>
      </body>
    </html>
  );
}
