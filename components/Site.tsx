import { person, pick, t, type Lang } from "@/data/site";
import Header from "./Header";
import DevCard from "./DevCard";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import CopyEmail from "./CopyEmail";
import MacPreview from "./MacPreview";

const Arrow = () => <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>;

function SectionHead({ n, kicker, title, id }: { n: string; kicker: string; title: string; id: string }) {
  return (
    <div id={id} className="mb-14 grid gap-6 md:grid-cols-12">
      <div className="md:col-span-3">
        <p className="font-mono text-[12px] uppercase tracking-[0.25em] text-mute"><span className="text-accent">{n}</span> — {kicker}</p>
      </div>
      <h2 className="font-display text-[clamp(34px,5vw,64px)] leading-[1.02] tracking-tight md:col-span-9">{title}</h2>
    </div>
  );
}

const techs = ["Java", "SQL", "React", "Next.js", "TypeScript", "JavaScript", "Git", "ServiceNow", "Linux", "Shopify", "Tailwind", "Vercel", "HTML / CSS", "Maven", "XML"];

export default function Site({ lang }: { lang: Lang }) {
  const L = lang;
  return (
    <>
      <Header lang={L} />
      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden pt-28 md:pt-32">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
          <div className="blob -left-32 top-10 h-[420px] w-[420px] bg-accent" aria-hidden />
          <div className="blob right-0 top-40 h-[380px] w-[380px] bg-accent2" style={{ animationDelay: "-6s" }} aria-hidden />
          <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-20 md:px-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:pb-28">
            <div className="min-w-0">
              <Reveal y={14}>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.22em] text-mute">
                  <span>{pick(t.hero.role, L)}</span><span className="h-px w-8 bg-line" /><span>{person.city}, CH</span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 font-display text-[clamp(72px,22vw,88px)] md:text-[clamp(88px,13.5vw,200px)] leading-[0.88]">
                  Achille<br /><span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">Balme</span><span className="text-accent2">.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-9 max-w-xl font-display text-[clamp(22px,2.4vw,30px)] leading-snug">{pick(t.hero.line, L)}</p>
                <p className="mt-5 max-w-xl text-[15.5px] leading-7 text-mute">{pick(t.hero.lede, L)}</p>
              </Reveal>
              <Reveal delay={0.28}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a href={L === "en" ? "/mac/?from=en" : "/mac/"} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition hover:bg-accent hover:text-white">
                    {pick(t.hero.ctaMac, L)} <Arrow />
                  </a>
                  <a href={person.cv} className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium transition hover:border-ink">
                    {pick(t.hero.ctaCv, L)} <span aria-hidden>↓</span>
                  </a>
                </div>
                <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-line bg-card px-4 py-2 text-[13px]">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-[#2fb457]" />{pick(t.hero.avail, L)}
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.25} className="justify-self-center">
              <DevCard lang={L} />
            </Reveal>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="overflow-hidden border-y border-line py-5" aria-hidden>
          <div className="marquee font-display text-[clamp(26px,3.4vw,44px)]">
            {[...techs, ...techs].map((x, i) => (
              <span key={i} className="flex items-center whitespace-nowrap">
                <span className={i % 3 === 1 ? "text-accent" : ""}>{x}</span>
                <span className="mx-7 text-mute">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* PROFIL */}
        <section className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
          <SectionHead id="profil" n="01" kicker={pick(t.profile.kicker, L)} title={pick(t.profile.title, L)} />
          <div className="grid gap-12 md:grid-cols-12">
            <div className="space-y-6 text-[17px] leading-8 text-mute md:col-span-6 md:col-start-4">
              {pick(t.profile.p, L).map((p, i) => <Reveal key={i} delay={i * 0.06}><p>{p}</p></Reveal>)}
            </div>
          </div>
          <div className="mt-20 grid grid-cols-2 border-t border-line md:grid-cols-4">
            {t.stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.07} className="border-b border-line py-8 pr-4 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
                <div className="font-display text-[clamp(46px,6vw,84px)] leading-none"><CountUp to={s.v} /></div>
                <p className="mt-3 max-w-[18ch] text-[13px] leading-5 text-mute">{pick(s.l, L)}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PARCOURS */}
        <section className="bg-paper2">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
            <SectionHead id="parcours" n="02" kicker={pick(t.path.kicker, L)} title={pick(t.path.title, L)} />
            <ol className="md:col-span-12">
              {t.path.items.map((it, i) => (
                <Reveal key={i}>
                  <li className="group grid gap-3 border-t border-line py-9 md:grid-cols-12 md:gap-8">
                    <p className="font-mono text-[13px] tracking-wide text-mute md:col-span-3">{it.when}</p>
                    <div className="md:col-span-5">
                      <h3 className="font-display text-[30px] leading-tight transition-colors group-hover:text-accent">{pick(it.what, L)}</h3>
                      <p className="mt-1 text-[14px] text-mute">{pick(it.where, L)}</p>
                    </div>
                    <ul className="space-y-2 text-[14.5px] leading-6 text-mute md:col-span-4">
                      {pick(it.pts, L).map((p) => <li key={p} className="flex gap-3"><span className="mt-[10px] h-px w-3 flex-none bg-accent" />{p}</li>)}
                    </ul>
                  </li>
                </Reveal>
              ))}
              <li className="border-t border-line" />
            </ol>
          </div>
        </section>

        {/* PROJETS */}
        <section className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
          <SectionHead id="projets" n="03" kicker={pick(t.projects.kicker, L)} title={pick(t.projects.title, L)} />
          <Reveal>
            <article className="relative overflow-hidden rounded-[28px] bg-panel p-8 text-panel-fg ring-1 ring-white/10 md:p-14">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent opacity-30 blur-3xl" aria-hidden />
              <p className="relative font-mono text-[12px] uppercase tracking-[0.22em] opacity-70">{pick(t.projects.featured.tag, L)}</p>
              <div className="relative mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <h3 className="font-display text-[clamp(36px,5vw,66px)] leading-[1.02]">{pick(t.projects.featured.title, L)}</h3>
                  <p className="mt-2 font-mono text-[12px] uppercase tracking-widest opacity-60">{t.projects.featured.org}</p>
                  <p className="mt-6 max-w-xl text-[16px] leading-7 opacity-80">{pick(t.projects.featured.text, L)}</p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {t.projects.featured.stack.map((s) => <span key={s} className="rounded-full border border-white/20 px-3 py-1 font-mono text-[11.5px]">{s}</span>)}
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.22em] opacity-60">{pick(t.projects.impactLabel, L)}</p>
                  <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
                    {pick(t.projects.featured.impact, L).map((x) => <li key={x} className="py-4 text-[15px] leading-6">{x}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
          <ul className="mt-6">
            {t.projects.list.map((p) => {
              const inner = (
                <>
                  <span className="font-mono text-[12px] text-mute">{p.n}</span>
                  <div>
                    <h3 className="font-display text-[clamp(30px,4vw,50px)] leading-none transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent">{p.title}</h3>
                    <p className="mt-2 font-mono text-[11.5px] uppercase tracking-widest text-mute">{pick(p.meta, L)}</p>
                  </div>
                  <p className="max-w-md text-[14.5px] leading-6 text-mute">{pick(p.text, L)}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
                    <span className="flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-mute">{s}</span>)}</span>
                    {"href" in p && p.href ? <span className="ml-2 rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-paper">{pick(t.projects.open, L)} →</span> : null}
                  </div>
                </>
              );
              const cls = "group grid items-start gap-4 border-b border-line py-8 md:grid-cols-[48px_1.1fr_1.2fr_1fr] md:gap-8";
              return (
                <Reveal key={p.n}>
                  <li>{"href" in p && p.href ? <a href={p.href} className={cls} {...(p.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{inner}</a> : <div className={cls}>{inner}</div>}</li>
                </Reveal>
              );
            })}
          </ul>
        </section>

        {/* COMPETENCES */}
        <section className="bg-paper2">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
            <SectionHead id="competences" n="04" kicker={pick(t.skills.kicker, L)} title={pick(t.skills.title, L)} />
            <div className="grid gap-10 md:grid-cols-3">
              {t.skills.groups.map((g, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <h3 className="border-b border-ink pb-3 font-mono text-[12px] uppercase tracking-[0.22em]">{pick(g.h, L)}</h3>
                  <ul className="mt-2">
                    {g.items.map((it, k) => {
                      const label = typeof it === "string" ? it : pick(it, L);
                      return <li key={k} className="flex items-baseline justify-between border-b border-line py-3 font-display text-[23px] leading-tight"><span>{label}</span><span className="font-mono text-[10px] text-accent">0{k + 1}</span></li>;
                    })}
                  </ul>
                </Reveal>
              ))}
            </div>
            <div className="mt-20 grid gap-12 md:grid-cols-2">
              <Reveal>
                <h3 className="border-b border-ink pb-3 font-mono text-[12px] uppercase tracking-[0.22em]">{pick(t.skills.langs.h, L)}</h3>
                {t.skills.langs.items.map((x, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-line py-4">
                    <div><p className="font-display text-[22px] leading-tight">{pick(x.n, L)}</p><p className="text-[13px] text-mute">{pick(x.l, L)}</p></div>
                    <span className="flex gap-1.5" aria-hidden>{Array.from({ length: 5 }).map((_, d) => <i key={d} className={`h-2.5 w-2.5 rounded-full ${d < x.d ? "bg-accent" : "bg-line"}`} />)}</span>
                  </div>
                ))}
              </Reveal>
              <Reveal delay={0.08}>
                <h3 className="border-b border-ink pb-3 font-mono text-[12px] uppercase tracking-[0.22em]">{pick(t.skills.life.h, L)}</h3>
                <ul>{pick(t.skills.life.items, L).map((x) => <li key={x} className="border-b border-line py-4 text-[15.5px] leading-6">{x}</li>)}</ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* MAC */}
        <section>
        <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
          <SectionHead id="mac" n="05" kicker={pick(t.mac.kicker, L)} title={pick(t.mac.title, L)} />
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.4fr]">
            <Reveal>
              <p className="text-[17px] leading-8 text-mute">{pick(t.mac.text, L)}</p>
              <a href={L === "en" ? "/mac/?from=en" : "/mac/"} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition hover:bg-accent hover:text-white">{pick(t.mac.cta, L)} <Arrow /></a>
              <p className="mt-5 font-mono text-[11.5px] tracking-wide text-mute">{pick(t.mac.hint, L)}</p>
            </Reveal>
            <Reveal delay={0.1}><MacPreview cta={pick(t.mac.cta, L)} href={L === "en" ? "/mac/?from=en" : "/mac/"} /></Reveal>
          </div>
        </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative overflow-hidden bg-panel text-panel-fg">
          <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent opacity-25 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent2 opacity-20 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
            <p className="font-mono text-[12px] uppercase tracking-[0.25em] opacity-60"><span className="text-accent">06</span> — {pick(t.contact.kicker, L)}</p>
            <Reveal>
              <h2 className="mt-6 font-display text-[clamp(52px,10vw,150px)] leading-[0.9] tracking-[-0.02em]">{pick(t.contact.title, L)}</h2>
            </Reveal>
            <div className="mt-14 grid gap-10 md:grid-cols-12">
              <p className="max-w-md text-[16px] leading-7 opacity-75 md:col-span-4">{pick(t.contact.text, L)}</p>
              <div className="md:col-span-8">
                <a href={`mailto:${person.email}`} className="link-u break-all font-display text-[clamp(26px,4.6vw,60px)] leading-tight">{person.email}</a>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <CopyEmail email={person.email} label={pick(t.contact.copy, L)} done={pick(t.contact.copied, L)} />
                  <a href={person.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition hover:border-white">LinkedIn ↗</a>
                  <a href={person.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition hover:border-white">GitHub ↗</a>
                  <a href={person.cv} className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition hover:brightness-110">{pick(t.hero.ctaCv, L)} ↓</a>
                </div>
              </div>
            </div>
            <footer className="mt-20 grid gap-8 border-t border-white/15 pt-8 text-[13px] md:mt-24 md:grid-cols-[1fr_auto] md:items-end">
              <div className="space-y-1.5">
                <p className="font-display text-[20px] leading-none">Achille Balme</p>
                <p className="opacity-60">{pick(t.footer, L)}</p>
                <p className="font-mono text-[11.5px] uppercase tracking-wider opacity-50">© 2026 · {person.site}</p>
              </div>
              <nav className="flex flex-wrap gap-x-6 gap-y-2 opacity-80" aria-label="Footer">
                <a href="#top" className="underline-offset-4 hover:underline">{L === "fr" ? "Haut de page" : "Back to top"}</a>
                <a href={L === "en" ? "/mac/?from=en" : "/mac/"} className="underline-offset-4 hover:underline">{pick(t.macNav, L)}</a>
                <a href={pick(t.legalHref, L)} className="underline-offset-4 hover:underline">{pick(t.legal, L)}</a>
              </nav>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
