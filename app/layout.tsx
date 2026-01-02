import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FiyatTakip",
  description: "Akıllı Fiyat Takip Sistemi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{
          __html: `
            ::-webkit-scrollbar { width: 8px; }
            ::-webkit-scrollbar-track { background: #112217; }
            ::-webkit-scrollbar-thumb { background: #23482f; border-radius: 4px; }
            ::-webkit-scrollbar-thumb:hover { background: #13ec5b; }
            .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
          `
        }} />
      </head>
      <body className={`${manrope.className} bg-background-light dark:bg-[#102216] text-slate-900 dark:text-white`}>
        {children}
      </body>
    </html>
  );
}