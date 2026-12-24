import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllProjectSlugs, getProjectBySlug } from '@/data/projects';
import ProjectDetail from '@/components/ProjectDetail';
import { pageMetadata } from '@/config/seo';
import JsonLd from '@/components/JsonLd';
import { projectSchema } from '@/config/structured-data';

// Every project is built ahead of time from the content files, so any other slug is a 404.
// This sends unknown slugs to the prerendered app/not-found page.
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return undefined;

  const description =
    project.description.length > 160
      ? project.description.substring(0, 157) + '...'
      : project.description;

  return pageMetadata({
    title: `${project.title} | Cinedise Studio`,
    description,
    path: `/${slug}`,
    image: project.headerImage || undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <ProjectDetail project={project} />
    </>
  );
}
