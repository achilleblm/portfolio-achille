"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { person, pick, t, type Lang } from "@/data/site";
import { projects } from "@/content/projects";
import { homeHref, projectHref } from "@/lib/routes";
import { setRootData } from "@/lib/rootData";

type Cmd = { id: string; group: string; label: string; hint?: string; keywords?: string; run: () => void };

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const copy = {
  open: { fr: "Rechercher ou lancer une action", en: "Search or run an action" },
  placeholder: { fr: "Où aller, quoi faire…", en: "Where to go, what to do…" },
  empty: { fr: "Aucun résultat. Essaie « CV », « Dajuma » ou « contact ».", en: "No results. Try “CV”, “Dajuma” or “contact”." },
  goto: { fr: "Aller à", en: "Go to" },
  projects: { fr: "Projets", en: "Projects" },
  actions: { fr: "Actions", en: "Actions" },
  links: { fr: "Liens", en: "Links" },
  cv: { fr: "Télécharger le CV", en: "Download the CV" },
  mail: { fr: "Écrire un e-mail", en: "Write an email" },
  copyMail: { fr: "Copier l’adresse e-mail", en: "Copy email address" },
  copied: { fr: "Adresse copiée", en: "Address copied" },
  mac: { fr: "Ouvrir mon Mac", en: "Open my Mac" },
  theme: { fr: "Basculer clair / sombre", en: "Toggle light / dark" },
  print: { fr: "Imprimer ou enregistrer en PDF", en: "Print or save as PDF" },
  lang: { fr: "Read in English", en: "Lire en français" },
  nav: { fr: "↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer", en: "↑ ↓ to move · Enter to open · Esc to close" },
};

/** ⌘K / Ctrl+K command palette: jump to a section, open a project, download the CV, copy the email… */
export default function CommandPalette({ lang: L, alt }: { lang: Lang; alt?: string }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const back = useRef<HTMLElement | null>(null);
  const router = useRouter();

  const close = useCallback(() => { setOpen(false); setQ(""); setSel(0); back.current?.focus?.(); }, []);
  const show = useCallback(() => { back.current = document.activeElement as HTMLElement; setOpen(true); }, []);

  const cmds = useMemo<Cmd[]>(() => {
    const home = homeHref(L);
    // Next.js pages go through the router; the Mac (static build), the PDF and external links load normally
    const isPage = (url: string) => url.startsWith("/") && !url.startsWith("/mac") && !url.endsWith(".pdf");
    const go = (url: string) => () => { if (isPage(url)) router.push(url); else window.location.assign(url); };
    const section = (id: string) => () => {
      if (window.location.pathname === home || window.location.pathname === home + "/") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      else router.push(`${home}#${id}`);
    };
    return [
      ...pick(t.nav, L).map(([id, label]) => ({ id: `s-${id}`, group: copy.goto[L], label, run: section(id) })),
      ...projects.map((p) => ({ id: `p-${p.id}`, group: copy.projects[L], label: p.title[L], hint: p.kind[L], keywords: p.stack.join(" "), run: go(projectHref(p.id, L)) })),
      { id: "cv", group: copy.actions[L], label: copy.cv[L], hint: "PDF", keywords: "resume curriculum", run: go(person.cv) },
      { id: "mail", group: copy.actions[L], label: copy.mail[L], hint: person.email, keywords: "contact email", run: go(`mailto:${person.email}`) },
      { id: "copy", group: copy.actions[L], label: copy.copyMail[L], keywords: "contact clipboard", run: () => { navigator.clipboard?.writeText(person.email).then(() => { setToast(copy.copied[L]); setTimeout(() => setToast(""), 1800); }).catch(() => {}); } },
      { id: "mac", group: copy.actions[L], label: copy.mac[L], hint: "/mac", keywords: "macos desktop bureau", run: go(L === "en" ? "/mac/?from=en" : "/mac/") },
      { id: "theme", group: copy.actions[L], label: copy.theme[L], keywords: "dark light mode theme sombre clair", run: () => setRootData("theme", document.documentElement.dataset.theme === "dark" ? "light" : "dark") },
      { id: "print", group: copy.actions[L], label: copy.print[L], hint: "⌘P", keywords: "imprimer print pdf cv", run: () => setTimeout(() => window.print(), 50) },
      { id: "lang", group: copy.actions[L], label: copy.lang[L], keywords: "language langue english francais", run: go(alt ?? (L === "fr" ? "/en" : "/")) },
      { id: "gh", group: copy.links[L], label: "GitHub", hint: "im4R3S", run: go(person.github) },
      { id: "li", group: copy.links[L], label: "LinkedIn", hint: "achille-balme", run: go(person.linkedin) },
    ];
  }, [L, alt, router]);

  const shown = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return cmds;
    return cmds.filter((c) => { const hay = norm(`${c.label} ${c.hint ?? ""} ${c.group} ${c.keywords ?? ""}`); return words.every((w) => hay.includes(w)); });
  }, [cmds, q]);

  // Global shortcut, plus a custom event so the header button can open it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (open) close(); else show(); }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-command-palette", onOpen); };
  }, [open, close, show]);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" }); }, [sel]);

  const run = (c?: Cmd) => { if (!c) return; close(); c.run(); };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((i) => (i + 1) % Math.max(shown.length, 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((i) => (i - 1 + shown.length) % Math.max(shown.length, 1)); }
    else if (e.key === "Enter") { e.preventDefault(); run(shown[sel]); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") e.preventDefault(); // keep focus inside the dialog
  };

  const isHead = (i: number) => i === 0 || shown[i - 1].group !== shown[i].group;
  return (
    <>
      {toast && <div role="status" className="no-print fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-[13px] text-paper shadow-lg">{toast}</div>}
      {open && (
        <div className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div role="dialog" aria-modal="true" aria-label={copy.open[L]} className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)]" onKeyDown={onKeyDown}>
            <div className="flex items-center gap-3 border-b border-line px-4">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-mute" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input
                ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }}
                placeholder={copy.placeholder[L]} aria-label={copy.open[L]}
                role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant={shown[sel] ? `cmd-${shown[sel].id}` : undefined}
                className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-mute focus-visible:outline-none"
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-mute">esc</kbd>
            </div>
            <ul id="cmd-list" ref={list} role="listbox" className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
              {shown.length === 0 && <li className="px-3 py-6 text-center text-[14px] text-mute">{copy.empty[L]}</li>}
              {shown.map((c, i) => {
                return (
                  <li key={c.id} role="presentation">
                    {isHead(i) && <p className="px-3 pb-1 pt-3 text-[12px] text-mute" aria-hidden>{c.group}</p>}
                    <button
                      id={`cmd-${c.id}`} data-i={i} role="option" aria-selected={i === sel} tabIndex={-1}
                      onMouseMove={() => setSel(i)} onClick={() => run(c)}
                      className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-[14.5px] ${i === sel ? "bg-accent text-white" : ""}`}
                    >
                      <span className="truncate">{c.label}</span>
                      {c.hint && <span className={`truncate text-[12.5px] ${i === sel ? "text-white/80" : "text-mute"}`}>{c.hint}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="border-t border-line px-4 py-2.5 text-[12px] text-mute">{copy.nav[L]}</p>
          </div>
        </div>
      )}
    </>
  );
}
