import { person, pick, t, type Lang } from "@/data/site";
import { projects } from "@/content/projects";
import { projectHref } from "@/lib/routes";
import Header from "./Header";
import DevCard from "./DevCard";
import CopyEmail from "./CopyEmail";
import MacPreview from "./MacPreview";
import Shots from "./Shots";
import Flow from "./Flow";
import Footer from "./Footer";

function SectionHead({ id, label, title, lead }: { id: string; label: string; title: string; lead?: string }) {
  return (
    <div id={id} className="mb-14 grid gap-4 md:grid-cols-12 md:gap-6">
      <h2 className="text-[15px] font-medium text-accent md:col-span-3 md:pt-3">{label}</h2>
      <div className="md:col-span-9">
        <p className="font-display text-[clamp(32px,4.6vw,58px)] leading-[1.04]">{title}</p>
        {lead && <p className="mt-5 max-w-2xl text-[16.5px] leading-7 text-mute">{lead}</p>}
      </div>
    </div>
  );
}

const host = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

const Chips = ({ items, dark = false }: { items: string[]; dark?: boolean }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((s) => <li key={s} className={`rounded-full border px-2.5 py-0.5 text-[12px] ${dark ? "border-white/20" : "border-line text-mute"}`}>{s}</li>)}
  </ul>
);

export default function Site({ lang }: { lang: Lang }) {
  const L = lang;
  const macHref = L === "en" ? "/mac/?from=en" : "/mac/";
  const featured = projects.find((p) => p.featured)!;
  const web = projects.filter((p) => p.images?.length);
  const mac = projects.find((p) => p.id === "mon-mac")!;
  return (
    <>
      <Header lang={L} />
      <main id="main">
        {/* HERO: who, what, available when, and the two actions a recruiter wants */}
        {/* Fills exactly one screen (minus nothing: the fixed header overlays the top padding), content centred vertically */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
          <div className="grid-lines no-print pointer-events-none absolute inset-0" aria-hidden />
          <div className="blob -left-32 top-10 h-[420px] w-[420px] bg-accent" aria-hidden />
          <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-12 px-5 py-14 md:px-8 md:py-16 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)]">
            <div className="min-w-0">
              <p className="text-[15px] text-mute">{pick(t.hero.role, L)} · {person.city}</p>
              <h1 className="mt-4 font-display text-[clamp(60px,17vw,80px)] md:text-[clamp(80px,10vw,144px)] lg:[@media(max-height:800px)]:text-[clamp(72px,8vw,112px)] leading-[0.9]">
                Achille<br /><span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">Balme</span><span className="text-accent2">.</span>
              </h1>
              <p className="mt-8 max-w-xl font-display text-[clamp(22px,2.4vw,30px)] leading-snug">{pick(t.hero.line, L)}</p>
              <div className="no-print mt-9 flex flex-wrap items-center gap-3">
                <a href={macHref} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition hover:bg-accent hover:text-white">
                  {pick(t.hero.ctaMac, L)} <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
                <a href={person.cv} className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium transition hover:border-ink">
                  {pick(t.hero.ctaCv, L)} <span aria-hidden>↓</span>
                </a>
                <a href="#contact" className="link-u ml-1 text-sm font-medium text-mute hover:text-ink">{pick(t.hero.ctaContact, L)}</a>
              </div>
              <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-card px-4 py-2 text-[13px]">
                <span className="pulse-dot h-2 w-2 rounded-full bg-[#2fb457]" />{pick(t.hero.avail, L)}
              </p>
              <p className="print-only mt-4 text-[12px]">{person.email} · {person.site} · linkedin.com/in/achille-balme · github.com/im4R3S</p>
            </div>
            <div className="no-print justify-self-center w-full max-w-[500px]"><DevCard lang={L} /></div>
          </div>
        </section>

        {/* PROFIL */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-32">
            <SectionHead id="profil" label={pick(t.profile.kicker, L)} title={pick(t.profile.title, L)} />
            <div className="grid gap-12 md:grid-cols-12">
              <div className="space-y-6 text-[17px] leading-8 text-mute md:col-span-6 md:col-start-4">
                {pick(t.profile.p, L).map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
            <dl className="mt-20 grid grid-cols-2 border-t border-line md:grid-cols-4">
              {t.stats.map((s, i) => (
                <div key={i} className="border-b border-line py-8 pr-4 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
                  <dt className="sr-only">{pick(s.l, L)}</dt>
                  <dd className="font-display text-[clamp(44px,5.5vw,76px)] leading-none">{s.v}</dd>
                  <dd className="mt-3 max-w-[20ch] text-[13.5px] leading-5 text-mute">{pick(s.l, L)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* PROJETS */}
        <section className="bg-paper2">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-32">
            <SectionHead id="projets" label={pick(t.projects.title, L)} title={pick(t.projects.featuredTitle, L)} lead={pick(t.projects.lead, L)} />

            {/* Featured: internal app, explained with a diagram instead of screenshots */}
            <article className="relative overflow-hidden rounded-[28px] bg-panel p-7 text-panel-fg md:p-12" style={{ viewTransitionName: `panel-${featured.id}` }}>
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent opacity-30 blur-3xl" aria-hidden />
              <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <p className="text-[14px] opacity-70">Jaeger-LeCoultre · {featured.year} · {pick(featured.kind, L)}</p>
                  <h3 className="mt-4 font-display text-[clamp(32px,4.4vw,58px)] leading-[1.02]" style={{ viewTransitionName: `title-${featured.id}` }}>{pick(featured.title, L)}</h3>
                  <p className="mt-6 max-w-xl text-[16px] leading-7 opacity-80">{pick(featured.summary, L)}</p>
                  <div className="mt-7"><Chips items={featured.stack} dark /></div>
                  <a href={projectHref(featured.id, L)} className="no-print mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-accent hover:text-white">
                    {pick(t.projects.caseStudy, L)} <span aria-hidden>→</span>
                  </a>
                </div>
                <div className="lg:pt-2">
                  <Flow steps={pick(t.projects.flow, L)} caption={pick(t.projects.flowCaption, L)} />
                </div>
              </div>
            </article>

            {/* Client websites, each with real screenshots */}
            <div className="mt-20 space-y-24 md:mt-28 md:space-y-32">
              {web.map((p, i) => (
                <article key={p.id} className="print-cols grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                    <a href={projectHref(p.id, L)} aria-label={`${pick(p.title, L)} · ${pick(t.projects.caseStudy, L)}`} className="block transition-transform duration-300 hover:-translate-y-1">
                      <Shots p={p} lang={L} />
                    </a>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-[14px] text-mute">{pick(p.kind, L)} · {p.year}</p>
                    <h3 className="mt-3 font-display text-[clamp(34px,4vw,52px)] leading-none" style={{ viewTransitionName: `title-${p.id}` }}>{pick(p.title, L)}</h3>
                    <p className="mt-5 text-[16px] leading-7 text-mute">{pick(p.summary, L)}</p>
                    <p className="mt-5 flex items-center gap-2 text-[13.5px]"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{pick(p.status, L)}</p>
                    <div className="mt-5"><Chips items={p.stack} /></div>
                    <div className="no-print mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <a href={projectHref(p.id, L)} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition hover:bg-accent hover:text-white">
                        {pick(t.projects.caseStudy, L)} <span aria-hidden>→</span>
                      </a>
                      {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="link-u text-sm font-medium text-mute hover:text-ink">{host(p.url)} ↗</a>}
                      {p.devUrl && <a href={p.devUrl} target="_blank" rel="noreferrer" className="link-u text-sm text-mute hover:text-ink">{p.devLabel ? pick(p.devLabel, L) : host(p.devUrl)} ↗</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* The Mac version, shown live */}
            <article id="mac" className="no-print mt-24 grid items-center gap-10 border-t border-line pt-16 md:mt-32 lg:grid-cols-[0.8fr_1.4fr]">
              <div>
                <p className="text-[14px] text-mute">{pick(mac.kind, L)} · {mac.year}</p>
                <h3 className="mt-3 font-display text-[clamp(34px,4vw,52px)] leading-none" style={{ viewTransitionName: "title-mon-mac" }}>{pick(t.mac.title, L)}</h3>
                <p className="mt-5 text-[16px] leading-7 text-mute">{pick(t.mac.text, L)}</p>
                <div className="mt-5"><Chips items={mac.stack} /></div>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a href={macHref} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition hover:bg-accent hover:text-white">{pick(t.mac.cta, L)} <span aria-hidden>→</span></a>
                  <a href={projectHref(mac.id, L)} className="link-u text-sm font-medium text-mute hover:text-ink">{pick(t.projects.caseStudy, L)}</a>
                </div>
                <p className="mt-5 text-[13px] text-mute">{pick(t.mac.hint, L)}</p>
              </div>
              <div style={{ viewTransitionName: "shot-mon-mac" }}><MacPreview cta={pick(t.mac.cta, L)} href={macHref} /></div>
            </article>
          </div>
        </section>

        {/* PARCOURS */}
        <section>
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-32">
            <SectionHead id="parcours" label={pick(t.path.kicker, L)} title={pick(t.path.title, L)} />
            <ol>
              {t.path.items.map((it, i) => (
                <li key={i} className="grid gap-3 border-t border-line py-9 md:grid-cols-12 md:gap-8">
                  <p className="text-[14px] tabular-nums text-mute md:col-span-3">{it.when}</p>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-[28px] leading-tight">{pick(it.what, L)}</h3>
                    <p className="mt-1 text-[14px] text-mute">{pick(it.where, L)}</p>
                  </div>
                  <ul className="space-y-2 text-[14.5px] leading-6 text-mute md:col-span-4">
                    {pick(it.pts, L).map((p) => <li key={p} className="flex gap-3"><span className="mt-[10px] h-px w-3 flex-none bg-accent" />{p}</li>)}
                  </ul>
                </li>
              ))}
              <li className="border-t border-line" aria-hidden />
            </ol>
          </div>
        </section>

        {/* COMPETENCES */}
        <section className="bg-paper2">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-32">
            <SectionHead id="competences" label={pick(t.skills.kicker, L)} title={pick(t.skills.title, L)} />
            <div className="grid gap-10 md:grid-cols-3">
              {t.skills.groups.map((g, i) => (
                <div key={i}>
                  <h3 className="border-b border-ink pb-3 text-[14px] font-medium">{pick(g.h, L)}</h3>
                  <ul className="mt-2">
                    {g.items.map((it, k) => (
                      <li key={k} className="border-b border-line py-3 font-display text-[22px] leading-tight">{typeof it === "string" ? it : pick(it, L)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-20 grid gap-12 md:grid-cols-2">
              <div>
                <h3 className="border-b border-ink pb-3 text-[14px] font-medium">{pick(t.skills.langs.h, L)}</h3>
                {t.skills.langs.items.map((x, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-line py-4">
                    <div><p className="font-display text-[22px] leading-tight">{pick(x.n, L)}</p><p className="text-[13px] text-mute">{pick(x.l, L)}</p></div>
                    <span className="flex gap-1.5" aria-hidden>{Array.from({ length: 5 }).map((_, d) => <i key={d} className={`h-2.5 w-2.5 rounded-full ${d < x.d ? "bg-accent" : "bg-line"}`} />)}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="border-b border-ink pb-3 text-[14px] font-medium">{pick(t.skills.life.h, L)}</h3>
                <ul>{pick(t.skills.life.items, L).map((x) => <li key={x} className="border-b border-line py-4 text-[15.5px] leading-6">{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative overflow-hidden bg-panel text-panel-fg">
          <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent opacity-25 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-32">
            <h2 className="text-[15px] font-medium text-accent">{pick(t.contact.kicker, L)}</h2>
            <p className="mt-6 font-display text-[clamp(48px,9vw,136px)] leading-[0.92] tracking-[-0.02em]">{pick(t.contact.title, L)}</p>
            <div className="mt-14 grid gap-10 md:grid-cols-12">
              <p className="max-w-md text-[16px] leading-7 opacity-75 md:col-span-4">{pick(t.contact.text, L)}</p>
              <div className="md:col-span-8">
                <a href={`mailto:${person.email}`} className="link-u break-all font-display text-[clamp(26px,4.6vw,58px)] leading-tight">{person.email}</a>
                <div className="no-print mt-8 flex flex-wrap items-center gap-3">
                  <a href={person.cv} className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-accent hover:text-white">{pick(t.hero.ctaCv, L)} ↓</a>
                  <CopyEmail email={person.email} label={pick(t.contact.copy, L)} done={pick(t.contact.copied, L)} />
                  <a href={person.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition hover:border-white">LinkedIn ↗</a>
                  <a href={person.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition hover:border-white">GitHub ↗</a>
                </div>
              </div>
            </div>
            <Footer lang={L} />
          </div>
        </section>
      </main>
    </>
  );
}
