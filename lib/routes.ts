import type { Lang } from "@/data/site";

export const projectHref = (id: string, lang: Lang) => (lang === "en" ? `/en/projects/${id}` : `/projets/${id}`);
export const homeHref = (lang: Lang) => (lang === "en" ? "/en" : "/");
