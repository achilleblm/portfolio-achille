// Recherche de titres connus pour le lecteur Musique de la version Mac.
// La requête passe par ce serveur (le navigateur du visiteur ne contacte pas l'API de recherche) ;
// seuls les extraits audio de 30 s et les pochettes sont chargés depuis les serveurs d'Apple.
import { NextResponse } from "next/server";

export const runtime = "edge";

type ITunesTrack = {
  trackId?: number; trackName?: string; artistName?: string; artworkUrl100?: string;
  previewUrl?: string; trackViewUrl?: string; kind?: string;
};

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 80);
  if (q.length < 2) return NextResponse.json({ data: [] });
  const url = `https://itunes.apple.com/search?${new URLSearchParams({ term: q, media: "music", entity: "song", limit: "25", country: "CH", lang: "fr_fr" })}`;
  try {
    const r = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(6000) });
    if (!r.ok) return NextResponse.json({ data: [] }, { status: 502 });
    const j = (await r.json()) as { results?: ITunesTrack[] };
    const data = (j.results ?? [])
      .filter((t) => t.kind === "song" && t.previewUrl && t.trackId)
      .map((t) => ({
        id: `it-${t.trackId}`, title: t.trackName ?? "", artist: t.artistName ?? "",
        art: t.artworkUrl100?.replace("100x100bb", "600x600bb"),
        src: t.previewUrl, link: t.trackViewUrl,
      }));
    return NextResponse.json({ data }, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
  } catch {
    return NextResponse.json({ data: [] }, { status: 502 });
  }
}
