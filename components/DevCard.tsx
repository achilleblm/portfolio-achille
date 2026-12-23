"use client";
import { useEffect, useRef, useState } from "react";
import { person, type Lang } from "@/data/site";

type Seg = [string, string];
const K = "text-accent", S = "text-accent2", P = "text-mute", V = "text-ink";

function lines(lang: Lang): Seg[][] {
  const fr = lang === "fr";
  return [
    [["export const ", P], ["achille", V], [" = {", P]],
    [["  role", K], [": ", P], [fr ? '"Informaticien CFC"' : '"Software developer"', S], [",", P]],
    [["  lieu".replace("lieu", fr ? "lieu" : "base"), K], [": ", P], ['"Vevey, CH"', S], [",", P]],
    [["  stack", K], [": [", P], ['"Java"', S], [", ", P], ['"SQL"', S], [", ", P], ['"React"', S], [", ", P], ['"Next.js"', S], [", ", P], ['"TS"', S], ["],", P]],
    [["  experience", K], [": ", P], [fr ? '"5 ans · Jaeger-LeCoultre"' : '"5 yrs · Jaeger-LeCoultre"', S], [",", P]],
    [["  langues".replace("langues", fr ? "langues" : "languages"), K], [": [", P], ['"fr"', S], [", ", P], ['"en"', S], [", ", P], ['"de"', S], ["],", P]],
    [["  disponible", K], [": ", P], ["true", "text-[#2fb457]"], [", ", P], ["// ", P], ['"2027-01-01"', S]],
    [["  contact", K], [": ", P], [`"${person.email}"`, S], [",", P]],
    [["};", P]],
  ].map((l) => l as Seg[]).map((l, i) => (!fr && i === 6 ? ([["  available", K], [": ", P], ["true", "text-[#2fb457]"], [", ", P], ["// ", P], ['"2027-01-01"', S]] as Seg[]) : l));
}

/** Carte « code » qui s'écrit toute seule, avec une légère inclinaison 3D au survol. */
export default function DevCard({ lang }: { lang: Lang }) {
  const L = lines(lang);
  const total = L.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0), 0);
  const [n, setN] = useState(total);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    const id = setInterval(() => { i += 2; setN(i); if (i >= total) clearInterval(id); }, 22);
    return () => clearInterval(id);
  }, [total, lang]);

  const move = (e: React.MouseEvent) => {
    const el = card.current!, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  };
  const reset = () => { if (card.current) card.current.style.transform = "perspective(900px) rotateY(0) rotateX(0)"; };

  // Start offset of each line, so each segment knows how many of its characters are already typed.
  const starts = L.reduce<number[]>((acc, line, i) => [...acc, i === 0 ? 0 : acc[i - 1] + L[i - 1].reduce((m, [t]) => m + t.length, 0)], []);
  return (
    <div onMouseMove={move} onMouseLeave={reset} className="relative w-full max-w-[520px]">
      <div className="blob -right-10 -top-10 h-56 w-56 bg-accent2" aria-hidden />
      <div ref={card} className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-[0_40px_90px_-30px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-transform duration-200 ease-out" style={{ transform: "perspective(900px)" }}>
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <i className="h-3 w-3 rounded-full bg-[#ff5f57]" /><i className="h-3 w-3 rounded-full bg-[#febc2e]" /><i className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-[11.5px] text-mute">profile.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.85] sm:text-[13.5px]" aria-label="profile.ts" tabIndex={0}>
          {L.map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line.map(([t, c], k) => {
                const before = starts[i] + line.slice(0, k).reduce((m, [x]) => m + x.length, 0);
                const shown = Math.max(0, Math.min(t.length, n - before));
                return <span key={k} className={c}>{t.slice(0, shown)}<span className="opacity-0">{t.slice(shown)}</span></span>;
              })}
              {i === L.length - 1 && <span className="ml-0.5 inline-block h-[1.1em] w-[7px] translate-y-[3px] animate-pulse bg-accent" />}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
