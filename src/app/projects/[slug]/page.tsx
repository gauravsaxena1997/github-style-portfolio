import { notFound } from 'next/navigation';
import { CASE_STUDIES } from '@/data';
import { ProjectDetailPage } from '@/theme/components/ProjectDetailPage';

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = CASE_STUDIES.find((item) => item.slug === slug);
  if (!project) notFound();
  return <ProjectDetailPage project={project} />;
}
