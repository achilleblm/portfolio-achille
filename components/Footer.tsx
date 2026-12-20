import { person, pick, t, type Lang } from "@/data/site";

// Filled in by Vercel at build time; empty in local builds.
const sha = process.env.VERCEL_GIT_COMMIT_SHA ?? "";
const built = new Date().toISOString().slice(0, 10);

export default function Footer({ lang: L }: { lang: Lang }) {
  const home = L === "en" ? "/en" : "/";
  return (
    <footer className="mt-20 grid gap-8 border-t border-white/15 pt-8 text-[13px] md:mt-24 md:grid-cols-[1fr_auto] md:items-end">
      <div className="space-y-1.5">
        <p className="font-display text-[20px] leading-none">Achille Balme</p>
        <p className="opacity-60">{pick(t.footer, L)}</p>
        <p className="text-[12px] opacity-50">© 2026 · {person.site}</p>
        <p className="font-mono text-[11px] opacity-45">
          {L === "fr" ? "Version" : "Build"}{" "}
          {sha ? <a href={`https://github.com/im4R3S/portfolio-achille/commit/${sha}`} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">{sha.slice(0, 7)}</a> : "local"}
          {" · "}{built}{" · "}<a href="https://github.com/im4R3S/portfolio-achille" target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">{L === "fr" ? "code source" : "source code"}</a>
          <span className="hidden md:inline"> · {L === "fr" ? "astuce : ⌘K ou Ctrl K" : "tip: ⌘K or Ctrl K"}</span>
        </p>
      </div>
      <nav className="no-print flex flex-wrap gap-x-6 gap-y-2 opacity-80" aria-label="Footer">
        <a href={`${home}#top`} className="underline-offset-4 hover:underline">{L === "fr" ? "Haut de page" : "Back to top"}</a>
        <a href={L === "en" ? "/mac/?from=en" : "/mac/"} className="underline-offset-4 hover:underline">{pick(t.macNav, L)}</a>
        <a href={pick(t.legalHref, L)} className="underline-offset-4 hover:underline">{pick(t.legal, L)}</a>
      </nav>
    </footer>
  );
}
