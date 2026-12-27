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

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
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
