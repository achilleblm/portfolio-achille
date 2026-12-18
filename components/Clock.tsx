"use client";
import { useEffect, useRef, useState } from "react";
import { person } from "@/data/site";

/** Horloge des chemins de fer suisses : aiguille rouge qui s'arrête 1,5 s en haut de chaque minute. */
export default function Clock({ label }: { label: string }) {
  const hRef = useRef<SVGGElement>(null);
  const mRef = useRef<SVGGElement>(null);
  const sRef = useRef<SVGGElement>(null);
  const [digital, setDigital] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: person.tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
    let raf = 0;
    let lastText = "";
    const tick = () => {
      const now = Date.now();
      const p = Object.fromEntries(fmt.formatToParts(now).map((x) => [x.type, x.value]));
      const h = Number(p.hour), m = Number(p.minute), s = Number(p.second) + (now % 1000) / 1000;
      const sec = s >= 58.5 ? 360 : (s / 58.5) * 360;
      sRef.current?.setAttribute("transform", `rotate(${sec} 100 100)`);
      mRef.current?.setAttribute("transform", `rotate(${(m + s / 60) * 6} 100 100)`);
      hRef.current?.setAttribute("transform", `rotate(${((h % 12) + m / 60) * 30} 100 100)`);
      const text = `${p.hour}:${p.minute}`;
      if (text !== lastText) { lastText = text; setDigital(text); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <figure className="flex flex-col items-center gap-4" aria-label={`${label} ${digital}`}>
      <svg viewBox="0 0 200 200" className="w-[min(72vw,300px)] drop-shadow-[0_20px_40px_rgba(0,0,0,0.18)]" role="img" aria-hidden>
        <circle cx="100" cy="100" r="98" fill="var(--ink)" />
        <circle cx="100" cy="100" r="93" fill="var(--paper)" />
        {Array.from({ length: 60 }).map((_, i) => {
          const big = i % 5 === 0;
          return <line key={i} x1="100" y1={big ? 10 : 10} x2="100" y2={big ? 24 : 17} stroke="var(--ink)" strokeWidth={big ? 4 : 1.4} transform={`rotate(${i * 6} 100 100)`} />;
        })}
        <g ref={hRef} transform="rotate(300 100 100)"><rect x="95.5" y="44" width="9" height="62" rx="1.5" fill="var(--ink)" /></g>
        <g ref={mRef} transform="rotate(60 100 100)"><rect x="96.5" y="20" width="7" height="86" rx="1.5" fill="var(--ink)" /></g>
        <g ref={sRef} transform="rotate(0 100 100)">
          <rect x="99" y="30" width="2" height="82" fill="#e2321b" />
          <circle cx="100" cy="30" r="8" fill="#e2321b" />
        </g>
        <circle cx="100" cy="100" r="4.5" fill="#e2321b" />
      </svg>
      <figcaption className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
        <span className="block text-ink text-[15px] tracking-[0.12em]">{digital || "--:--"}</span>
        {label} · {person.coords}
      </figcaption>
    </figure>
  );
}
