import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import type { Lang } from "@/data/site";
import { Analytics } from "@vercel/analytics/next";
import ConsoleHello from "./ConsoleHello";
import "@/app/globals.css";

const themeScript = `try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;var pl=localStorage.getItem('palette');if(pl)document.documentElement.dataset.palette=pl}catch(e){}`;

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router root layout: <head> is valid here */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Google Search Console ownership (URL-prefix property https://achillebalme.dev/) */}
        <meta name="google-site-verification" content="8QJlmuJLpoL1IrIQxaBgMz7M3f9XFSFNhvHWfgb3EOU" />
        <link rel="author" href="/humans.txt" />
      </head>
      <body className="grain min-h-screen font-sans">{children}<Analytics /><ConsoleHello /></body>
    </html>
  );
}
