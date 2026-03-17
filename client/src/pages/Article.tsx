/**
 * Cap News Network - Article Detail Page
 * Design: Sleek Dark Newsroom Aesthetic
 * - Full article content with metadata
 * - Related articles section
 * - Share functionality
 */

import { useRoute } from 'wouter';
import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ArticleCard from '@/components/ArticleCard';
import { sampleArticles } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { ArrowLeft, Share2 } from 'lucide-react';

export default function Article() {
  const [match, params] = useRoute('/article/:id');

  if (!match) return null;

  const article = sampleArticles.find((a) => a.id === params?.id);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-12">
          <Link href="/blog">
            <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 cursor-pointer">
              <ArrowLeft size={20} />
              Back to Stories
            </button>
          </Link>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Article not found</h1>
            <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist.</p>
            <Link href="/blog">
              <button className="bg-primary text-primary-foreground px-6 py-2 rounded font-semibold hover:opacity-90 transition-opacity cursor-pointer">
                View All Stories
              </button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedArticles = sampleArticles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  const getBadgeClass = (category: string) => {
    switch (category) {
      case 'breaking':
        return 'breaking-badge';
      case 'investigation':
        return 'investigation-badge';
      case 'confirmed':
        return 'confirmed-badge';
      case 'missing':
        return 'cap-badge';
      default:
        return 'badge';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Article Header */}
        <section className="bg-secondary py-8 md:py-12 border-b border-border">
          <div className="container mx-auto px-4 max-w-3xl">
            <Link href="/blog">
              <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6 cursor-pointer">
                <ArrowLeft size={20} />
                Back to Stories
              </button>
            </Link>

            <div className="mb-4">
              <span className={getBadgeClass(article.category)}>{article.category}</span>
            </div>

            <h1 className="headline mb-4">{article.title}</h1>

            <div className="article-meta flex flex-wrap items-center gap-4 mb-6">
              <span>By {article.author}</span>
              <span>•</span>
              <span>{formatDate(article.publishedAt || article.createdAt)}</span>
              {article.tags.length > 0 && (
                <>
                  <span>•</span>
                  <div className="flex gap-2">
                    {article.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
              <Share2 size={18} />
              Share
            </button>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            {/* Featured Image */}
            {article.imageUrl && (
              <div className="mb-8 rounded-lg overflow-hidden">
                <img src={article.imageUrl} alt={article.title} className="w-full h-auto" />
              </div>
            )}
            {!article.imageUrl && (
              <div className="mb-8 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📰</div>
                  <p className="text-muted-foreground">Featured image</p>
                </div>
              </div>
            )}

            {/* Article Body */}
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{article.excerpt}</p>

              {article.content.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-foreground mb-6 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Article Footer */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="bg-secondary rounded-lg p-6">
                <h3 className="font-bold mb-2">About the author</h3>
                <p className="text-muted-foreground text-sm">
                  {article.author} is a contributing writer at Cap News Network, specializing in group chat investigations and missing person cases.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="py-12 md:py-16 bg-secondary/50 border-t border-border">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-8">Related Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedArticles.map((relArticle) => (
                  <ArticleCard key={relArticle.id} article={relArticle} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
