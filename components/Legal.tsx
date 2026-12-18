import { legal } from "@/data/legal";
import type { Lang } from "@/data/site";

export default function Legal({ lang }: { lang: Lang }) {
  const c = legal[lang];
  return (
    <main className="mx-auto max-w-[760px] px-5 pb-24 pt-10 md:px-8">
      <a href={lang === "fr" ? "/" : "/en"} className="link-u font-mono text-[12px] uppercase tracking-widest text-mute hover:text-ink">{c.back}</a>
      <h1 className="font-display mt-10 text-[clamp(38px,6vw,64px)] leading-[1.02]">{c.title}</h1>
      <p className="mt-3 font-mono text-[12px] text-mute">{c.updated}</p>
      <p className="mt-8 rounded-2xl border border-line bg-card p-6 text-[17px] leading-8">{c.intro}</p>
      {c.blocks.map((b) => (
        <section key={b.h} className="mt-12">
          <h2 className="font-display text-[26px] leading-tight">{b.h}</h2>
          {b.p.map((x, i) => <p key={i} className="mt-3 text-[15.5px] leading-7 text-mute">{x}</p>)}
        </section>
      ))}
    </main>
  );
}
