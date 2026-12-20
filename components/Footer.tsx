import { person, pick, t, type Lang } from "@/data/site";

export default function Footer({ lang: L }: { lang: Lang }) {
  const home = L === "en" ? "/en" : "/";
  return (
    <footer className="mt-20 grid gap-8 border-t border-white/15 pt-8 text-[13px] md:mt-24 md:grid-cols-[1fr_auto] md:items-end">
      <div className="space-y-1.5">
        <p className="font-display text-[20px] leading-none">Achille Balme</p>
        <p className="opacity-60">{pick(t.footer, L)}</p>
        <p className="text-[12px] opacity-50">© 2026 · {person.site}</p>
      </div>
      <nav className="flex flex-wrap gap-x-6 gap-y-2 opacity-80" aria-label="Footer">
        <a href={`${home}#top`} className="underline-offset-4 hover:underline">{L === "fr" ? "Haut de page" : "Back to top"}</a>
        <a href={L === "en" ? "/mac/?from=en" : "/mac/"} className="underline-offset-4 hover:underline">{pick(t.macNav, L)}</a>
        <a href={pick(t.legalHref, L)} className="underline-offset-4 hover:underline">{pick(t.legal, L)}</a>
      </nav>
    </footer>
  );
}
