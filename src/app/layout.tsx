import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ChamaConnect — Chama management for Kenya",
  description:
    "Blockchain-ready Chama management: contributions, loans, and transparency for African savings groups.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} min-h-screen bg-[#0a0a0a] font-sans text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
