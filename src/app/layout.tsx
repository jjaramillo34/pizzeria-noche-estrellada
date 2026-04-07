import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Vincent van Gogh | La Noche Estrellada",
  description:
    "Biografia visual de Vincent van Gogh inspirada en The Starry Night y en la identidad artistica de La Noche Estrellada.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  keywords: [
    "Vincent van Gogh",
    "The Starry Night",
    "biografia",
    "arte",
    "La Noche Estrellada",
    "pizzeria tematica",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#050914] text-[#f5f0e6]">{children}</body>
    </html>
  );
}
