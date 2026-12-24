import Link from 'next/link';
import { getRecentPosts } from '@/lib/blog/blog-data';
import { formatDate, cn } from '@/lib/utils';
import { categoryLabels, categoryColors } from '@/lib/blog/blog-types';
import { ImageHero } from '@/components/ImageHero';
import { ScrollStage, ParallaxLayer } from '@/components/ScrollStage';
import { ScrollReveal, StaggeredReveal } from '@/components/ScrollReveal';

const features = [
  {
    title: 'Privacy First',
    description: 'Photos are blurred by default. You control who sees your pictures and contact details through our request-approval system.',
    icon: '🔒',
  },
  {
    title: 'Verified Community',
    description: 'Mandatory phone verification for all members. Optional government ID verification adds a trusted badge to your profile.',
    icon: '✅',
  },
  {
    title: 'Cultural Alignment',
    description: 'Filter by religion, community, caste, mother tongue, and family values. Find someone who truly shares your background.',
    icon: '🏠',
  },
  {
    title: 'Family-Friendly',
    description: 'Profiles can be created by parents, siblings, or relatives. Our platform respects traditional family involvement.',
    icon: '👨‍👩‍👧‍👦',
  },
  {
    title: 'Expert Guidance',
    description: 'Read articles on relationship advice, wedding planning, cultural traditions, and legal matters from our community blog.',
    icon: '📖',
  },
  {
    title: 'Free to Connect',
    description: 'Send interest, accept connections, and chat with matches completely free. No hidden paywalls for basic features.',
    icon: '💝',
  },
];

export default function HomePage() {
  const recentPosts = getRecentPosts(3);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--dark)]">
      {/* Image Hero - The Scroll Moment */}
      <ImageHero
        backgroundImage="/hero-bg-new.png"
        eyebrow="Community Matrimony"
        title={"Find Your\nLife Partner"}
        subtitle="A trusted platform combining community-focused matchmaking with insightful relationship guidance. Built on privacy, verified profiles, and cultural alignment."
        cta={{ label: 'Get Started Free', href: '/register' }}
        height="100svh"
      />

      {/* Atmospheric Transition Layer */}
      <div className="relative z-20 -mt-[20svh] h-[20svh] bg-gradient-to-t from-[var(--dark)] to-transparent pointer-events-none" />

      {/* Trust Indicators - Pinned Scroll Stage */}
      <ScrollStage height="200svh" className="relative z-10 bg-fixed" style={{ backgroundImage: 'var(--surface-gradient)' }}>
        {/* Subtle Background Glow */}
        <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: 'var(--accent-glow)' }} />

        <div className="h-[100svh] sticky top-0 flex items-center justify-center px-6">
          <div className="w-full max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: '5000+', label: 'Verified Profiles' },
                { value: '200+', label: 'Communities' },
                { value: '500+', label: 'Success Stories' },
                { value: '100%', label: 'Phone Verified' },
              ].map((stat, i) => (
                <ScrollReveal key={i} delay={i * 100} className="group">
                  <div className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight-display text-[var(--accent)] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-[var(--muted-foreground)] text-sm font-medium uppercase tracking-wide-mono">
                    {stat.label}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </ScrollStage>

      {/* Features - Reveal Sections */}
      <section className="section-reveal bg-[var(--dark)] px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal delay={0} className="text-center mb-16">
            <p className="tracking-wide-mono text-[var(--accent)] mb-3">Why Choose Us</p>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-light tracking-tight-display text-[var(--light)] mb-4">
              Built for Families,<br />Designed for Trust
            </h2>
            <p className="text-[var(--muted-foreground)] text-lg md:text-xl max-w-3xl mx-auto">
              We understand that marriage is not just between two individuals, but a union of families and values.
            </p>
          </ScrollReveal>

          <StaggeredReveal baseDelay={200} staggerDelay={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <ScrollReveal key={feature.title}>
                <div className="glass-card p-8 hover:border-[var(--accent)]/50 transition-all duration-500 group">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-[var(--light)] mb-3">{feature.title}</h3>
                  <p className="text-[var(--muted-foreground)] leading-relaxed">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </StaggeredReveal>
        </div>
      </section>

      {/* Latest Blog Posts - Reveal Sections */}
      <section className="section-reveal bg-[var(--dark-elevated)] px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal delay={0} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
            <div>
              <p className="tracking-wide-mono text-[var(--accent)] mb-2">Latest from Our Blog</p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-light tracking-tight-display text-[var(--light)]">
                Expert Advice &amp; Real Stories
              </h2>
            </div>
            <ScrollReveal delay={100}>
              <Link
                href="/blog"
                className="btn-pill btn-pill-outline inline-flex items-center gap-2"
              >
                View All Articles
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </ScrollReveal>
          </ScrollReveal>

          <StaggeredReveal baseDelay={200} staggerDelay={100} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <ScrollReveal key={post.slug}>
                <article className="glass-card overflow-hidden hover:border-[var(--accent)]/50 transition-all duration-500 group">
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
                      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </StaggeredReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-reveal bg-gradient-to-br from-[var(--accent)] to-[var(--accent-muted)] px-6">
        <div className="max-w-3xl mx-auto text-center py-20">
          <ScrollReveal delay={0}>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-light tracking-tight-display text-[var(--dark)] mb-4">
              Ready to Begin Your Journey?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-[var(--dark)]/80 text-lg mb-10 max-w-2xl mx-auto">
              Join thousands of verified members in our community. Create your profile today and take the first step towards finding your life partner.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <Link href="/register" className="btn-pill btn-pill-outline border-[var(--dark)] text-[var(--dark)] hover:bg-[var(--dark)] hover:text-[var(--accent)]">
              Get Started Free
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--dark)] border-t border-[var(--border)] px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-[var(--light)] font-semibold mb-4 tracking-wide-mono">Platform</h4>
              <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                <li><Link href="/browse" className="hover:text-[var(--accent)] transition-colors">Browse Profiles</Link></li>
                <li><Link href="/register" className="hover:text-[var(--accent)] transition-colors">Create Profile</Link></li>
                <li><Link href="/blog" className="hover:text-[var(--accent)] transition-colors">Community Blog</Link></li>
                <li><Link href="/success-stories" className="hover:text-[var(--accent)] transition-colors">Success Stories</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[var(--light)] font-semibold mb-4 tracking-wide-mono">Support</h4>
              <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                <li><Link href="/help" className="hover:text-[var(--accent)] transition-colors">Help Center</Link></li>
                <li><Link href="/safety" className="hover:text-[var(--accent)] transition-colors">Safety Tips</Link></li>
                <li><Link href="/privacy" className="hover:text-[var(--accent)] transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-[var(--accent)] transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[var(--light)] font-semibold mb-4 tracking-wide-mono">Community</h4>
              <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                <li><Link href="/guidelines" className="hover:text-[var(--accent)] transition-colors">Community Guidelines</Link></li>
                <li><Link href="/report" className="hover:text-[var(--accent)] transition-colors">Report a Profile</Link></li>
                <li><Link href="/contact" className="hover:text-[var(--accent)] transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[var(--light)] font-semibold mb-4 tracking-wide-mono">Stay Updated</h4>
              <p className="text-sm text-[var(--muted-foreground)] mb-4">Subscribe for relationship advice and community updates.</p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-[var(--radius-tech)] bg-[var(--dark-muted)] border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-sm text-[var(--light)]"
                />
                <button className="btn-pill btn-pill-primary text-sm px-4 py-2">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          <div className="border-t border-[var(--border)] pt-8 text-center text-sm text-[var(--muted-foreground)]">
            <p>© 2024 Community Matrimony. Built with care for our community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}