"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/data/site";
import { setRootData, useRootData } from "@/lib/rootData";

export const palettes = [
  { id: "cobalt", fr: "Cobalt", en: "Cobalt", c: ["#3b5bff", "#2fb4ff"] },
  { id: "violet", fr: "Ultraviolet", en: "Ultraviolet", c: ["#8a4dff", "#ff4fa3"] },
  { id: "emeraude", fr: "Émeraude", en: "Emerald", c: ["#12a46f", "#9be15d"] },
  { id: "corail", fr: "Corail", en: "Coral", c: ["#ff5a36", "#ffb020"] },
  { id: "graphite", fr: "Graphite", en: "Graphite", c: ["#6fb800", "#2fd3a0"] },
];

export default function PalettePicker({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const cur = useRootData("palette", "cobalt");
  const ref = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", off); document.removeEventListener("keydown", esc); };
  }, [open]);
  const pick = (id: string) => setRootData("palette", id);
  const active = palettes.find((p) => p.id === cur) ?? palettes[0];
  return (
    <div ref={ref} className="relative">
      <button ref={btn} onClick={() => setOpen((o) => !o)} aria-label={lang === "fr" ? "Couleurs" : "Colours"} aria-expanded={open}
        className="grid h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11 place-items-center rounded-full border border-line transition hover:border-ink">
        <span className="h-4 w-4 rounded-full" style={{ background: `conic-gradient(${active.c[0]} 0 50%, ${active.c[1]} 50% 100%)` }} />
      </button>
      {open && (
        <div role="group" aria-label={lang === "fr" ? "Palette de couleurs" : "Colour palette"} className="pop-in glass absolute right-0 top-12 w-52 rounded-2xl border border-line bg-paper/95 p-2 shadow-2xl backdrop-blur-xl">
          <p className="px-3 pb-1 pt-2 text-[12.5px] text-mute" aria-hidden>{lang === "fr" ? "Couleurs" : "Colours"}</p>
          {palettes.map((p) => (
            <button key={p.id} aria-pressed={cur === p.id} onClick={() => pick(p.id)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 pointer-coarse:py-3 text-left text-[13.5px] transition hover:bg-paper2">
              <span className="h-5 w-5 rounded-full ring-1 ring-line" style={{ background: `linear-gradient(135deg, ${p.c[0]}, ${p.c[1]})` }} />
              <span className="flex-1">{p[lang]}</span>
              {cur === p.id && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
