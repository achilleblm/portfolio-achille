import type { Metadata } from "next";
import Link from "next/link";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = { title: "Page introuvable · Achille Balme", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <RootShell lang="fr">
      <main className="mx-auto flex min-h-screen max-w-[1240px] flex-col justify-center px-5 py-24 md:px-8">
        <p className="font-mono text-[13px] text-mute">404</p>
        <h1 className="mt-4 font-display text-[clamp(48px,9vw,120px)] leading-[0.95]">Cette page n’existe pas<span className="text-accent2">.</span></h1>
        <p className="mt-6 max-w-xl text-[17px] leading-8 text-mute">Le lien est peut-être ancien. Le portfolio, lui, est toujours là. <span lang="en">This page does not exist, but the portfolio does.</span></p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link href="/" className="rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition hover:bg-accent hover:text-[var(--on-accent)]">Retour au portfolio</Link>
          <Link href="/en" className="rounded-full border border-line px-6 py-3.5 text-sm font-medium transition hover:border-ink">English version</Link>
          <a href="/mac" className="link-u ml-1 text-sm font-medium text-mute hover:text-ink">Ouvrir mon Mac</a>
        </div>
      </main>
    </RootShell>
  );
}
