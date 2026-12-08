/**
 * What a blog post looks like. Every post in data/posts/ is a BlogData
 * object; BlogPost.tsx draws one.
 */

export interface BlogImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface BlogSection {
  heading: string | null;
  body: string;
  /** Optional figure shown after the section text. */
  image?: BlogImage;
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogCta {
  heading: string;
  body: string;
  email: string;
  phone: string;
}

export interface BlogData {
  slug: string;
  title: string;
  /** Optional SEO <title>; falls back to `title` (before any colon) when absent. */
  seoTitle?: string;
  /** Optional meta description; falls back to `excerpt` when absent. */
  metaDescription?: string;
  date: string;
  category: string;
  heroImage: string;
  excerpt: string;
  tags: string[];
  sections: BlogSection[];
  faq?: BlogFaq[];
  cta?: BlogCta;
}
