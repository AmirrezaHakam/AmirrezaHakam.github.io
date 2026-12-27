import type { Metadata } from "next";
import { Inter, Vazirmatn } from "next/font/google";
import { LocaleProvider } from "@/components/LocaleProvider";
import { en } from "@/data/en";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  fallback: [
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
  fallback: ["Tahoma", "Segoe UI", "system-ui", "sans-serif"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://amirreza-portfolio.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: en.meta.title,
  description: en.meta.description,
  authors: [{ name: en.hero.name, url: "https://github.com/AmirrezaHakam" }],
  creator: en.hero.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fa_IR"],
    url: "/",
    siteName: en.hero.name,
    title: en.meta.title,
    description: en.meta.description,
    images: [
      {
        url: en.hero.portrait.src,
        width: 1728,
        height: 2304,
        alt: en.hero.portrait.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: en.meta.title,
    description: en.meta.description,
    images: [en.hero.portrait.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      dir="ltr"
      className={`${inter.variable} ${vazirmatn.variable}`}
    >
      <body className="min-h-dvh bg-canvas text-text-primary antialiased">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
