"use client";
import { useEffect, useRef, useState } from "react";

/** Aperçu vivant du Mac : iframe 1440×900 réduite, chargée quand la section arrive à l'écran. */
export default function MacPreview({ cta, href = "/mac" }: { cta: string; href?: string }) {
  const box = useRef<HTMLAnchorElement>(null);
  const [scale, setScale] = useState(0.5);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1440));
    ro.observe(el); setScale(el.clientWidth / 1440);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoad(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);
  return (
    <a ref={box} href={href} aria-label={cta} className="group relative block overflow-hidden rounded-[18px] border border-line bg-[#0d0f14] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]" style={{ aspectRatio: "16 / 10" }}>
      {load && (
        <iframe src="/mac?embed" title="Aperçu du Mac" tabIndex={-1} inert loading="lazy" className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" style={{ width: 1440, height: 900, transform: `scale(${scale})` }} />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black opacity-0 shadow-xl transition-all duration-300 group-hover:-translate-y-1 group-hover:opacity-100 max-md:opacity-100">
        {cta} <span aria-hidden>→</span>
      </span>
    </a>
  );
}
