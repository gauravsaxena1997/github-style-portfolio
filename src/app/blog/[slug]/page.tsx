import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/data';
import { GitHubHeader } from '@/theme/components/GitHubHeader';

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <div className="tech-theme">
      <GitHubHeader isProjectPage />
      <main id="main-content" className="article">
        <Link href="/blog">← All posts</Link>
        <h1>{post.title}</h1>
        <p><time>{post.publishedAt}</time> · {post.readTime}</p>
        {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </main>
    </div>
  );
}
