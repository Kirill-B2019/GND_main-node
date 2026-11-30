import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "ГАНИМЕД — смарт-блокчейн экосистемы НЕКСУС | Майнинг mGND",
  description:
    "Российский смарт-блокчейн с ГОСТ-криптографией: токенизация RWA, экологические и гуманитарные токены, майнинг собственной ЦФА mGND по 259-ФЗ.",
  keywords: [
    "ГАНИМЕД",
    "НЕКСУС",
    "GND",
    "mGND",
    "ЦФА",
    "259-ФЗ",
    "токенизация",
    "RWA",
    "блокчейн",
    "майнинг",
    "экологические токены",
    "гуманитарные токены",
    "GOST",
  ],
  authors: [{ name: "KB @CerberRus — Nexus Invest Team" }],
  openGraph: {
    title: "ГАНИМЕД — смарт-блокчейн экосистемы НЕКСУС",
    description:
      "Токенизация RWA, экологические и гуманитарные токены, майнинг собственной ЦФА mGND.",
    siteName: "ГАНИМЕД",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${jetbrains.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
