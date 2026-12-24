import { getPostBySlug, getAllPosts } from '@/lib/blog/blog-data';
import { notFound } from 'next/navigation';
import { formatDate, cn } from '@/lib/utils';
import { categoryLabels, categoryColors } from '@/lib/blog/blog-types';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto">
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium uppercase',
              categoryColors[post.category]
            )}
          >
            {categoryLabels[post.category]}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-black dark:text-zinc-100 mb-4">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400">
          <div className="flex items-center gap-1">
            <span>By {post.author.name}</span>
          </div>
          <span>·</span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>·</span>
          <span>{post.readTime} min read</span>
        </div>
      </header>

      {post.coverImage && (
        <div className="rounded-xl overflow-hidden mb-8 aspect-video">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="prose prose-zinc dark:prose-invert max-w-none">
        <p className="lead text-lg text-zinc-700 dark:text-zinc-300 mb-8">{post.excerpt}</p>
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>

      <footer className="mt-12 pt-8 border-t">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <a
              key={tag}
              href={`/blog?tag=${tag}`}
              className="px-3 py-1 rounded-full text-sm bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            >
              {tag}
            </a>
          ))}
        </div>
      </footer>
    </article>
  );
}