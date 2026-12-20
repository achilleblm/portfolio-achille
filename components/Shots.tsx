import Image from "next/image";
import type { Lang, Project } from "@/content/projects";

/** Desktop screenshot in a light browser frame, with the phone screenshot overlapping its corner. */
export default function Shots({ p, lang, priority = false, large = false }: { p: Project; lang: Lang; priority?: boolean; large?: boolean }) {
  // Same name on the home page and on the case study: the browser morphs one into the other on navigation.
  const vt = { viewTransitionName: `shot-${p.id}` } as React.CSSProperties;
  const desktop = p.images?.find((i) => i.device === "desktop");
  const mobile = p.images?.find((i) => i.device === "mobile");
  if (!desktop) return null;
  const host = p.url?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className={`relative ${mobile ? "pb-10 pr-8 sm:pr-14" : ""}`} style={vt}>
      <figure className="overflow-hidden rounded-[14px] border border-line bg-card shadow-[0_30px_60px_-35px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" />
          {host && <span className="ml-3 truncate rounded-md bg-paper2 px-2.5 py-0.5 font-mono text-[10.5px] text-mute">{host}</span>}
        </div>
        <Image src={desktop.src} alt={desktop.alt[lang]} width={1440} height={900} priority={priority} sizes={large ? "(min-width: 1240px) 1000px, 92vw" : "(min-width: 1024px) 640px, 92vw"} className="block h-auto w-full" />
      </figure>
      {mobile && (
        <figure className="absolute bottom-0 right-0 w-[26%] min-w-[92px] max-w-[190px] overflow-hidden rounded-[18px] border-[5px] border-ink bg-ink shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)]">
          <Image src={mobile.src} alt={mobile.alt[lang]} width={390} height={844} sizes="190px" className="block h-auto w-full rounded-[13px]" />
        </figure>
      )}
    </div>
  );
}
