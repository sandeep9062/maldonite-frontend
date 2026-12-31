import { getProjectBySlug } from '@/app/actions/projects';
import ProjectDetailsClient from './ProjectDetailsClient';
import { notFound } from 'next/navigation';
import { createSeoMetadata, toSeoText } from '@/lib/seo';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return createSeoMetadata({
      path: `/projects/${slug}`,
      title: 'Project Not Found | Maldonite',
      description: 'The Maldonite project you requested could not be found.',
      noIndex: true,
    });
  }

  const firstImage = project.image?.[0] || undefined;
  const description = toSeoText(project.description, 160);

  return createSeoMetadata({
    path: `/projects/${project.slug}`,
    title: `${toSeoText(project.title, 48)} | Maldonite`,
    description,
    image: firstImage,
    imageAlt: project.title,
    type: 'article',
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailsClient project={project} />;
}
