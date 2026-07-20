import { notFound } from "next/navigation";
import { getProject, PROJECTS } from "@/lib/projects-data";
import { generatePageMeta } from "@/lib/seo";
import ProjectDetailContent from "./ProjectDetailContent";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map(p => ({ id: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};

  return generatePageMeta({
    title: project.title,
    description: project.summary.slice(0, 160),
    path: `/projects/${id}`,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return notFound();

  return <ProjectDetailContent project={project} />;
}
