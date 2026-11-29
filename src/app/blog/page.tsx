import { GitHubHeader } from '@/theme/components/GitHubHeader';
import { BlogPreview } from '@/theme/components/BlogPreview';

export const metadata = { title: 'Writing' };

export default function BlogPage() {
  return <div className="tech-theme"><GitHubHeader isProjectPage /><main id="main-content"><BlogPreview standalone /></main></div>;
}
