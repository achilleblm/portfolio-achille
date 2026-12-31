"use client";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { setRootData, useRootData, useScrolledPast } from "@/lib/rootData";
import { t, pick, type Lang } from "@/data/site";

const CommandPalette = lazy(() => import("./CommandPalette"));

// Keep the project catalogue and router actions out of the initial client bundle.
function PaletteShortcut({ lang, alt }: { lang: Lang; alt?: string }) {
  const [trigger, setTrigger] = useState<{ focus: HTMLElement | null } | null>(null);
  useEffect(() => {
    if (trigger) return;
    const activate = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      setTrigger({ focus: document.activeElement instanceof HTMLElement ? document.activeElement : null });
    };
    window.addEventListener("keydown", activate);
    return () => window.removeEventListener("keydown", activate);
  }, [trigger]);
  return trigger ? (
    <Suspense fallback={null}>
      <CommandPalette lang={lang} alt={alt} initialFocus={trigger.focus} />
    </Suspense>
  ) : null;
}

export default function Header({ lang, alt }: { lang: Lang; alt?: string }) {
  const scrolled = useScrolledPast(24);
  const dark = useRootData("theme", "light") === "dark";
  const [menu, setMenu] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  // Highlights the section currently on screen in the navigation (home page only)
  const [active, setActive] = useState("");
  useEffect(() => {
    const ids = pick(t.nav, lang).map(([id]) => id);
    // Observe the whole <section> around each anchor, so the item stays lit while reading it.
    const map = new Map<Element, string>();
    ids.forEach((id) => { const el = document.getElementById(id); if (el) map.set(el.closest("section") ?? el, id); });
    if (!map.size) return;
    // The hero has no entry in the menu: reaching it clears the highlight.
    const hero = document.querySelector("main > section");
    if (hero && !map.has(hero)) map.set(hero, "");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(map.get(e.target) ?? "");
    }, { rootMargin: "-45% 0px -54% 0px" });
    map.forEach((_, el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);
  // Esc closes the mobile menu and hands focus back to its button
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); menuBtn.current?.focus(); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);
  const toggle = () => setRootData("theme", dark ? "light" : "dark");
  const other = alt ?? (lang === "fr" ? "/en" : "/");
  const home = lang === "fr" ? "/" : "/en";
  return (
    <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper">
      {lang === "fr" ? "Aller au contenu" : "Skip to content"}
    </a>
    <PaletteShortcut lang={lang} alt={alt} />
    <header className={`no-print fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${scrolled || menu ? "border-b border-line glass bg-paper/80 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href={`${home}#top`} className="flex items-center gap-2.5" aria-label="Achille Balme">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-ink font-display text-[14px] text-paper">AB</span>
          <span className="hidden text-sm font-medium sm:block">Achille Balme</span>
        </a>
        <nav className="hidden items-center gap-7 text-[14px] text-mute lg:flex">
          {pick(t.nav, lang).map(([id, label]) => (
            <a key={id} href={`${home}#${id}`} aria-current={active === id ? "true" : undefined} className={`link-u transition-colors hover:text-ink ${active === id ? "text-ink" : ""}`}>{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={other} hrefLang={lang === "fr" ? "en" : "fr"} className="grid h-9 min-w-9 pointer-coarse:h-11 pointer-coarse:min-w-11 place-items-center btn border border-line px-2.5 font-mono text-[12px] text-mute hover:border-ink hover:text-ink">
            {lang === "fr" ? "EN" : "FR"}
          </a>
          <button onClick={toggle} aria-label={lang === "fr" ? (dark ? "Passer en mode clair" : "Passer en mode sombre") : (dark ? "Switch to light mode" : "Switch to dark mode")} className="grid h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11 place-items-center btn border border-line text-mute hover:border-ink hover:text-ink">
            <span className="icon-swap" data-on={dark} aria-hidden>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" /></svg>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            </span>
          </button>
          <button ref={menuBtn} onClick={() => setMenu((m) => !m)} aria-label={lang === "fr" ? (menu ? "Fermer le menu" : "Ouvrir le menu") : (menu ? "Close menu" : "Open menu")} aria-expanded={menu} className="grid h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11 place-items-center btn border border-line text-mute hover:border-ink hover:text-ink lg:hidden">
            <span className="icon-swap" data-on={menu} aria-hidden>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden><path d="M4 8h16M4 16h16" /></svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </span>
          </button>
          <a href={lang === "en" ? "/mac?from=en" : "/mac"} className="ml-1 hidden items-center gap-2 btn border border-line px-4 h-9 text-[13px] font-medium hover:border-ink sm:flex">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8C6.9 7.4 5.4 8.3 4.6 9.8c-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.8-1.1-2.8-4.4zM14.2 5.7c.6-.8 1.1-1.8.9-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1.1.1 2.1-.5 2.8-1.3z" /></svg>
            {pick(t.macNav, lang)}
          </a>
        </div>
      </div>
      {menu && (
        <nav className="menu-in border-b border-line glass bg-paper/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden" aria-label="Menu">
          {pick(t.nav, lang).map(([id, label]) => (
            <a key={id} href={`${home}#${id}`} onClick={() => setMenu(false)} className="block border-b border-line py-4 font-display text-[26px] leading-none">{label}</a>
          ))}
          <a href={lang === "en" ? "/mac?from=en" : "/mac"} className="mt-5 flex items-center justify-center btn bg-ink px-5 py-3.5 text-sm font-medium text-paper">{pick(t.macNav, lang)} →</a>
        </nav>
      )}
    </header>
    </>
  );
}
