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

const themeInitScript = `(function(){try{var t=localStorage.getItem('chamaconnect-theme');var r=document.documentElement;r.classList.remove('dark','light','cream');if(t==='light'||t==='cream'||t==='dark'){r.classList.add(t);}else{r.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${inter.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
