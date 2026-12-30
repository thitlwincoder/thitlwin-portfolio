import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/work/case-study";
import { getNextProject, getProject, projects } from "@/content/projects";

// Static content: a blocking navigation here is fine and keeps params out of Suspense.
export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} — ${project.tagline}`;
  return {
    title,
    description: project.intro,
    openGraph: {
      title: `${project.title} — Thit Lwin`,
      description: project.tagline,
      url: `/work/${project.slug}`,
    },
    twitter: {
      title: `${project.title} — Thit Lwin`,
      description: project.tagline,
    },
  };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return <CaseStudy project={project} nextProject={getNextProject(project.slug)} />;
}
