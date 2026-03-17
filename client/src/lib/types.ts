/**
 * Cap News Network - Shared Types
 * Design: Sleek Dark Newsroom Aesthetic
 * - Dark navy/charcoal backgrounds with teal and orange accents
 * - Professional yet playful tone
 */

export type ArticleStatus = 'published' | 'draft' | 'pending' | 'rejected';
export type ArticleCategory = 'breaking' | 'investigation' | 'confirmed' | 'missing' | 'exclusive' | 'general';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: ArticleCategory;
  status: ArticleStatus;
  createdAt: string;
  publishedAt?: string;
  imageUrl?: string;
  tags: string[];
}

export interface Submission {
  id: string;
  headline: string;
  content: string;
  author: string;
  category: ArticleCategory;
  tags: string[];
  imageUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  status: 'breaking' | 'investigation' | 'confirmed' | 'missing';
  timestamp: string;
}
