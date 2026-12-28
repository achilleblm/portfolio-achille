import MacPreview from "./MacPreview";
import { person, pick, t, type Lang } from "@/data/site";
import { projects, type Project } from "@/content/projects";
import { homeHref, projectHref } from "@/lib/routes";
import Header from "./Header";
import Shots from "./Shots";
import Flow from "./Flow";
import Footer from "./Footer";
import { projectJsonLd } from "@/lib/jsonld";

const host = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <h2 className="text-[15px] font-medium text-accent md:col-span-3">{title}</h2>
      <div className="text-[17px] leading-8 md:col-span-8">{children}</div>
    </section>
  );
}

export default function ProjectPage({ p, lang: L }: { p: Project; lang: Lang }) {
  const i = projects.findIndex((x) => x.id === p.id);
  const next = projects[(i + 1) % projects.length];
  const isMac = p.id === "mon-mac";
  const macHref = L === "en" ? "/mac?from=en" : "/mac";
  return (
    <>
      <Header lang={L} alt={projectHref(p.id, L === "fr" ? "en" : "fr")} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(p, L)) }} />
      <main id="main" className="pt-28 md:pt-32">
        <article>
          <header className="mx-auto max-w-[1240px] px-5 md:px-8">
            <a href={`${homeHref(L)}#projets`} className="link-u text-[14px] text-mute hover:text-ink">{pick(t.projects.back, L)}</a>
            <p className="mt-10 text-[15px] text-mute">{pick(p.kind, L)}</p>
            <h1 className="mt-3 max-w-4xl font-display text-[clamp(46px,8vw,112px)] leading-[0.95]">{pick(p.title, L)}</h1>
            <p className="mt-8 max-w-2xl font-display text-[clamp(20px,2.2vw,26px)] leading-snug">{pick(p.summary, L)}</p>
            <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-6 text-[14px] sm:grid-cols-4">
              <div><dt className="text-mute">{pick(t.projects.status, L)}</dt><dd className="mt-1 font-medium">{pick(p.status, L)}</dd></div>
              <div><dt className="text-mute">{pick(t.projects.year, L)}</dt><dd className="mt-1 font-medium">{p.year}</dd></div>
              {p.url && (
                <div><dt className="text-mute">{isMac ? (L === "fr" ? "En ligne" : "Online") : p.devUrl ? pick(t.projects.currentSite, L) : (L === "fr" ? "Site" : "Website")}</dt>
                  <dd className="mt-1 font-medium"><a href={isMac ? macHref : p.url} {...(isMac ? {} : { target: "_blank", rel: "noreferrer" })} className="link-u text-accent">{isMac ? pick(p.urlLabel!, L) : `${host(p.url)} ↗`}</a></dd>
                </div>
              )}
              {p.devUrl && (
                <div><dt className="text-mute">{p.devLabel ? pick(p.devLabel, L) : (L === "fr" ? "Version de travail" : "Working version")}</dt>
                  <dd className="mt-1 font-medium"><a href={p.devUrl} target="_blank" rel="noreferrer" className="link-u text-accent">{host(p.devUrl)} ↗</a></dd>
                </div>
              )}
            </dl>
          </header>

          {p.images?.length ? (
            <div className="mx-auto mt-16 max-w-[1240px] px-5 md:px-8"><Shots p={p} lang={L} priority large /></div>
          ) : isMac ? (
            <div className="mx-auto mt-16 max-w-[1240px] px-5 md:px-8"><MacPreview cta={pick(t.mac.cta, L)} href={macHref} /></div>
          ) : p.internal ? (
            <div className="mx-auto mt-16 max-w-[1240px] px-5 md:px-8">
              <div className="rounded-[28px] bg-panel p-7 text-panel-fg md:p-12">
                <Flow steps={pick(t.projects.flow, L)} caption={pick(t.projects.flowCaption, L)} />
                <p className="mt-6 text-[13.5px] opacity-70">{pick(t.projects.internalNote, L)}</p>
              </div>
            </div>
          ) : null}

          <div className="mx-auto mt-16 max-w-[1240px] px-5 pb-10 md:px-8">
            <Block title={pick(t.projects.context, L)}><p className="text-mute">{pick(p.context, L)}</p></Block>
            <Block title={pick(t.projects.role, L)}><p>{pick(p.role, L)}</p></Block>
            <Block title={pick(t.projects.work, L)}>
              <ul className="space-y-3">{pick(p.work, L).map((w) => <li key={w} className="flex gap-4"><span className="mt-[15px] h-px w-4 flex-none bg-accent" /><span>{w}</span></li>)}</ul>
            </Block>
            <Block title={pick(t.projects.result, L)}>
              <ul className="space-y-3">{pick(p.result, L).map((w) => <li key={w} className="flex gap-4"><span className="mt-[15px] h-px w-4 flex-none bg-accent" /><span>{w}</span></li>)}</ul>
            </Block>
            <Block title={pick(t.projects.stack, L)}>
              <ul className="flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-[14px]">{s}</li>)}</ul>
            </Block>
          </div>
        </article>

        <section className="bg-paper2">
          <a href={projectHref(next.id, L)} className="group mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-4 px-5 py-16 md:px-8 md:py-24">
            <span>
              <span className="block text-[15px] text-mute">{pick(t.projects.next, L)}</span>
              <span className="mt-2 block font-display text-[clamp(36px,6vw,80px)] leading-none transition-colors group-hover:text-accent">{pick(next.title, L)}</span>
            </span>
            <span aria-hidden className="font-display text-[clamp(36px,6vw,80px)] leading-none transition-transform group-hover:translate-x-2">→</span>
          </a>
        </section>

        <section className="bg-panel text-panel-fg">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8">
            <p className="max-w-2xl font-display text-[clamp(28px,3.6vw,44px)] leading-tight">{pick(t.contact.projectCta, L)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${person.email}`} className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-accent hover:text-[var(--on-accent)]">{person.email}</a>
              <a href={person.cv} className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium transition hover:border-white">{pick(t.hero.ctaCv, L)} ↓</a>
            </div>
            <Footer lang={L} />
          </div>
        </section>
      </main>
    </>
  );
}
