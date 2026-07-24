import type { Metadata } from "next";
import { Geist, Geist_Mono, Allura } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const accentFont = Allura({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Karen & Camille | Salsa On2 Barcelona",
  description:
    "Karen & Camille — dúo femenino de Salsa On2 en Barcelona. Clases particulares, coreografías, masterclasses, shows, eventos y Barcelona Dance Experience.",

  keywords: [
    "Salsa On2",
    "Barcelona",
    "Karen & Camille",
    "Clases de salsa",
    "Salsa Barcelona",
    "Coreografías",
    "Masterclass",
    "Dance Experience",
    "Shows",
  ],

  openGraph: {
    title: "Karen & Camille | Salsa On2 Barcelona",
    description:
      "Clases particulares, coreografías, shows y Barcelona Dance Experience.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
  lang="es"
  suppressHydrationWarning
  className={`${geistSans.variable} ${geistMono.variable} ${accentFont.variable} antialiased`}
>
      <body>{children}</body>
    </html>
  );
}