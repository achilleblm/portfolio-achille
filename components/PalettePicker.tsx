"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/data/site";

export const palettes = [
  { id: "cobalt", fr: "Cobalt", en: "Cobalt", c: ["#3b5bff", "#2fb4ff"] },
  { id: "violet", fr: "Ultraviolet", en: "Ultraviolet", c: ["#8a4dff", "#ff4fa3"] },
  { id: "emeraude", fr: "Émeraude", en: "Emerald", c: ["#12a46f", "#9be15d"] },
  { id: "corail", fr: "Corail", en: "Coral", c: ["#ff5a36", "#ffb020"] },
  { id: "graphite", fr: "Graphite", en: "Graphite", c: ["#6fb800", "#2fd3a0"] },
];

export default function PalettePicker({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState("cobalt");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setCur(document.documentElement.dataset.palette || "cobalt");
    const off = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, []);
  const pick = (id: string) => {
    document.documentElement.dataset.palette = id;
    try { localStorage.setItem("palette", id); } catch {}
    setCur(id);
  };
  const active = palettes.find((p) => p.id === cur) ?? palettes[0];
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label={lang === "fr" ? "Couleurs" : "Colours"} aria-expanded={open}
        className="grid h-9 w-9 place-items-center rounded-full border border-line transition hover:border-ink">
        <span className="h-4 w-4 rounded-full" style={{ background: `conic-gradient(${active.c[0]} 0 50%, ${active.c[1]} 50% 100%)` }} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-12 w-52 rounded-2xl border border-line bg-paper/95 p-2 shadow-2xl backdrop-blur-xl">
          <p className="px-3 pb-1 pt-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-mute">{lang === "fr" ? "Palette" : "Palette"}</p>
          {palettes.map((p) => (
            <button key={p.id} role="menuitemradio" aria-checked={cur === p.id} onClick={() => pick(p.id)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[13.5px] transition hover:bg-paper2">
              <span className="h-5 w-5 rounded-full ring-1 ring-line" style={{ background: `linear-gradient(135deg, ${p.c[0]}, ${p.c[1]})` }} />
              <span className="flex-1">{p[lang]}</span>
              {cur === p.id && <span className="text-accent">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
