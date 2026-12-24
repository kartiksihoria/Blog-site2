export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  author: {
    name: string;
    avatar?: string;
  };
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  category: BlogCategory;
  readTime: number; // in minutes
}

export type BlogCategory =
  | 'relationship-advice'
  | 'cultural-traditions'
  | 'wedding-planning'
  | 'success-stories'
  | 'community-news'
  | 'legal-financial';

export const categoryLabels: Record<BlogCategory, string> = {
  'relationship-advice': 'Relationship Advice',
  'cultural-traditions': 'Cultural Traditions',
  'wedding-planning': 'Wedding Planning',
  'success-stories': 'Success Stories',
  'community-news': 'Community News',
  'legal-financial': 'Legal & Financial',
};

export const categoryColors: Record<BlogCategory, string> = {
  'relationship-advice': 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
  'cultural-traditions': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  'wedding-planning': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  'success-stories': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  'community-news': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  'legal-financial': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};