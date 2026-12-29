import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

/** The server renders the page in Chinese, the default language. English is put in by the browser (see lib/lang.ts). */
export const metadata: Metadata = {
  title: "C109 第2天 — 我的社团清单",
  description: "个人用的 Comic Market 109 第2天（2026年12月30日）行程页：摊位、各社团的贩售内容、色纸抽选、展馆地图，以及 K-32a 的出摊指南。",
  // A personal planning page: keep it out of search results.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b10" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before the first paint. Sets dark mode, and for a visitor who chose English marks the page
 * as English and keeps the Chinese markup out of sight until App has swapped the text (globals.css: lang-wait).
 */
const bootScript = `try{var d=document.documentElement,t=localStorage.getItem('cm109:theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark');if(localStorage.getItem('cm109:lang')==='en'){d.lang='en';d.classList.add('lang-wait')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
