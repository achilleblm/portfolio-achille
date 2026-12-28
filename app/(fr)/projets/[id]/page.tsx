import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPage from "@/components/ProjectPage";
import { projectById, projects } from "@/content/projects";
import { projectMeta } from "@/lib/projectMeta";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: PageProps<"/projets/[id]">): Promise<Metadata> {
  const p = projectById((await params).id);
  return p ? projectMeta(p, "fr") : {};
}

export default async function Page({ params }: PageProps<"/projets/[id]">) {
  const p = projectById((await params).id);
  if (!p) notFound();
  return <ProjectPage p={p} lang="fr" />;
}
