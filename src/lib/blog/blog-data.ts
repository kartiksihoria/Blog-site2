import type { BlogPost, BlogCategory } from './blog-types';

export type { BlogPost, BlogCategory };

const posts: BlogPost[] = [
  {
    slug: 'finding-the-right-partner-in-modern-times',
    title: 'Finding the Right Partner in Modern Times',
    excerpt:
      'Navigating the world of matrimony has evolved. Here\'s how to balance traditional values with modern expectations when searching for a life partner.',
    content: `
# Finding the Right Partner in Modern Times

In today's fast-paced world, finding a life partner who shares your values, aspirations, and cultural background can feel like searching for a needle in a haystack. Yet, the fundamental principles of a successful marriage remain timeless.

## Balancing Tradition and Modernity

Many families today find themselves at the crossroads of tradition and modernity. The key is to:

1. **Communicate openly** about expectations early
2. **Respect family values** while maintaining personal autonomy
3. **Use technology wisely** as a tool, not a replacement for genuine connection

## What to Look For

Beyond the obvious criteria like education and profession, consider:

- **Shared values** around family, finance, and faith
- **Communication style** - how do they handle disagreements?
- **Life goals** - where do they see themselves in 5, 10, 20 years?

## The Role of Community

Community-focused platforms help filter for cultural alignment from the start, saving time and emotional energy. When both families share a cultural framework, many potential friction points are naturally resolved.

---

*Ready to begin your journey? Create your profile today and connect with like-minded individuals in our community.*
    `,
    coverImage: '/blog/finding-partner.jpg',
    author: {
      name: 'Priya Sharma',
      avatar: '/authors/priya.jpg',
    },
    publishedAt: '2024-01-15',
    tags: ['relationships', 'modern-dating', 'family-values'],
    category: 'relationship-advice',
    readTime: 5,
  },
  {
    slug: 'understanding-gotra-and-its-significance',
    title: 'Understanding Gotra and Its Significance in Marriage',
    excerpt:
      'Gotra plays a crucial role in many Indian communities. Learn about its origins, significance, and how it influences matchmaking decisions today.',
    content: `
# Understanding Gotra and Its Significance in Marriage

Gotra is a concept deeply rooted in Hindu tradition, representing a patrilineal clan system. Understanding its role can help families make informed decisions.

## What is Gotra?

A gotra traces lineage to one of the ancient sages (rishis). Members of the same gotra are considered siblings in the spiritual sense.

## Modern Interpretations

While traditionally strict, many communities today adopt nuanced approaches:
- Some consider only paternal gotra
- Others look at both maternal and paternal lines
- Some communities have relaxed these rules entirely

## Practical Considerations

When creating your profile, be clear about your family's stance on gotra compatibility. This transparency helps attract matches aligned with your family's expectations.
    `,
    coverImage: '/blog/gotra-significance.jpg',
    author: {
      name: 'Dr. Rajesh Iyer',
      avatar: '/authors/rajesh.jpg',
    },
    publishedAt: '2024-02-20',
    tags: ['gotra', 'traditions', 'hindu-marriage', 'culture'],
    category: 'cultural-traditions',
    readTime: 7,
  },
  {
    slug: 'wedding-budget-planning-guide',
    title: 'Complete Wedding Budget Planning Guide for Indian Families',
    excerpt:
      'Planning a wedding doesn\'t have to break the bank. Our comprehensive guide helps you allocate funds wisely across all major expense categories.',
    content: `
# Complete Wedding Budget Planning Guide

Indian weddings are beautiful celebrations, but they can be financially overwhelming. Here's a practical framework.

## Budget Allocation Framework

| Category | Recommended % | Notes |
|----------|---------------|-------|
| Venue & Catering | 40-50% | Biggest expense |
| Photography/Videography | 10-15% | Memories last forever |
| Attire & Jewelry | 15-20% | Include both families |
| Decor & Flowers | 8-12% | Can be optimized |
| Miscellaneous | 10% | Buffer for unexpected |

## Cost-Saving Tips

1. **Off-season dates** can save 20-30% on venues
2. **Digital invitations** reduce printing costs
3. **Local vendors** often provide better value
4. **Prioritize** what matters most to you as a couple

## Tracking Expenses

Create a shared spreadsheet with your partner and families. Transparency prevents conflicts later.
    `,
    coverImage: '/blog/wedding-budget.jpg',
    author: {
      name: 'Anita Desai',
      avatar: '/authors/anita.jpg',
    },
    publishedAt: '2024-03-10',
    tags: ['wedding-planning', 'budget', 'finance', 'tips'],
    category: 'wedding-planning',
    readTime: 8,
  },
  {
    slug: 'how-we-met-our-success-story',
    title: 'From First Message to Forever: A Success Story',
    excerpt:
      'Real couples share their journey from connecting on our platform to building a life together. Read inspiring stories from our community.',
    content: `
# From First Message to Forever: A Success Story

**Rohit & Meera's Journey**

"We both created profiles at our parents' insistence, honestly not expecting much. But when Rohit's request came through, something about his profile felt different—he'd taken the time to write a genuine note about why he connected with my answers."

**The First Conversation**

"Our first call lasted three hours. We talked about everything—our families, our weird habits, our fears about marriage. There was no 'interview' energy, just two people getting to know each other."

**Family Meeting**

"When our families met, it felt natural. Because we'd already discussed the important things, there were no surprises. Our parents could focus on getting to know each other."

**Advice for Others**

- Be honest in your profile—authenticity attracts the right person
- Don't rush, but don't drag things out either
- Involve families early if that's your culture
- Trust your intuition

---

*Could this be your story? Start your journey today.*
    `,
    coverImage: '/blog/success-story-rohit-meera.jpg',
    author: {
      name: 'Community Team',
      avatar: '/authors/team.jpg',
    },
    publishedAt: '2024-04-05',
    tags: ['success-story', 'testimonial', 'inspiration'],
    category: 'success-stories',
    readTime: 4,
  },
];

export function getAllPosts(): BlogPost[] {
  return posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return posts.filter((post) => post.category === category);
}

export function getAllCategories(): BlogCategory[] {
  return [
    'relationship-advice',
    'cultural-traditions',
    'wedding-planning',
    'success-stories',
    'community-news',
    'legal-financial',
  ];
}

export function getRecentPosts(limit = 3): BlogPost[] {
  return getAllPosts().slice(0, limit);
}