import { getAllPosts, getAllCategories, type BlogPost, type BlogCategory } from '@/lib/blog/blog-data';
import { cn } from '@/lib/utils';
import { categoryColors, categoryLabels } from '@/lib/blog/blog-types';
import Link from 'next/link';

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="flex flex-wrap gap-2 mb-8" aria-label="Blog categories">
        {categories.map((category: BlogCategory) => (
          <Link
            key={category}
            href={`/blog?category=${category}`}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium transition-colors',
              categoryColors[category],
              'hover:opacity-90'
            )}
          >
            {categoryLabels[category]}
          </Link>
        ))}
      </nav>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article key={post.slug} className="glass-card overflow-hidden hover:border-[var(--accent)]/50 transition-all duration-500 group">
            {post.coverImage && (
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className={cn(
                  'absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wide-mono',
                  categoryColors[post.category]
                )}>
                  {categoryLabels[post.category]}
                </span>
              </div>
            )}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-[var(--light)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="text-[var(--muted-foreground)] text-sm mb-4 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-[var(--muted-foreground)]">
                <span>{post.readTime} min read</span>
                <span>·</span>
                <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}</time>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}