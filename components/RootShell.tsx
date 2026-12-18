import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import type { Lang } from "@/data/site";
import "@/app/globals.css";

const themeScript = `try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;var pl=localStorage.getItem('palette');if(pl)document.documentElement.dataset.palette=pl}catch(e){}`;

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grain min-h-screen font-sans">{children}</body>
    </html>
  );
}
