"use client";
import { useEffect, useRef, useState } from "react";
import { person, type Lang } from "@/data/site";

type Seg = [string, string];
const K = "text-accent", S = "text-[var(--code-string)]", P = "text-mute", V = "text-ink";

function lines(lang: Lang): Seg[][] {
  const fr = lang === "fr";
  return [
    [["export const ", P], ["achille", V], [" = {", P]],
    [["  role", K], [": ", P], [fr ? '"Développeur full stack"' : '"Full stack developer"', S], [",", P]],
    [["  lieu".replace("lieu", fr ? "lieu" : "base"), K], [": ", P], ['"Vevey, CH"', S], [",", P]],
    [["  stack", K], [": [", P], ['"Java"', S], [", ", P], ['"SQL"', S], [", ", P], ['"React"', S], [", ", P], ['"Next.js"', S], [", ", P], ['"TS"', S], ["],", P]],
    [["  experience", K], [": ", P], [fr ? '"5 ans · Jaeger-LeCoultre"' : '"5 yrs · Jaeger-LeCoultre"', S], [",", P]],
    [["  langues".replace("langues", fr ? "langues" : "languages"), K], [": [", P], ['"fr"', S], [", ", P], ['"en"', S], [", ", P], ['"de"', S], ["],", P]],
    [[fr ? "  diplome" : "  diploma", K], [": ", P], [fr ? '"CFC Informaticien, 2025"' : '"Swiss CFC in IT, 2025"', S], [",", P]],
    [["  contact", K], [": ", P], [`"${person.email}"`, S], [",", P]],
    [["};", P]],
  ].map((l) => l as Seg[]);
}

/** Carte « code » qui s'écrit toute seule, avec une légère inclinaison 3D au survol. */
export default function DevCard({ lang }: { lang: Lang }) {
  const L = lines(lang);
  const total = L.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0), 0);
  const [n, setN] = useState(total);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Keep the complete server-rendered profile on small screens and touch devices.
    if (!matchMedia("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let i = 0;
    const id = setInterval(() => { i += 2; setN(i); if (i >= total) clearInterval(id); }, 22);
    return () => clearInterval(id);
  }, [total, lang]);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = card.current!, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  };
  const reset = () => { if (card.current) card.current.style.transform = "perspective(900px) rotateY(0) rotateX(0)"; };

  // Start offset of each line, so each segment knows how many of its characters are already typed.
  const starts = L.reduce<number[]>((acc, line, i) => [...acc, i === 0 ? 0 : acc[i - 1] + L[i - 1].reduce((m, [t]) => m + t.length, 0)], []);
  return (
    <div onPointerMove={move} onPointerLeave={reset} className="relative w-full max-w-[520px]">
      <div ref={card} className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-transform duration-200 ease-out" style={{ transform: "perspective(900px)" }}>
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <i className="h-3 w-3 rounded-full bg-[#ff5f57]" /><i className="h-3 w-3 rounded-full bg-[#febc2e]" /><i className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-[12px] text-mute">profile.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.85] sm:text-[14px]" aria-label="profile.ts" tabIndex={0}>
          {L.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap pl-[4ch] -indent-[4ch] sm:whitespace-pre sm:pl-0 sm:indent-0">
              {line.map(([t, c], k) => {
                const before = starts[i] + line.slice(0, k).reduce((m, [x]) => m + x.length, 0);
                const shown = Math.max(0, Math.min(t.length, n - before));
                return <span key={k} className={c}>{t.slice(0, shown)}<span className="opacity-0">{t.slice(shown)}</span></span>;
              })}
              {i === L.length - 1 && <span className="ml-0.5 inline-block h-[1.1em] w-[7px] translate-y-[3px] animate-pulse bg-accent motion-reduce:animate-none" />}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
