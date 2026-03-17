/**
 * Cap News Network - Homepage
 * Design: Sleek Dark Newsroom Aesthetic
 * - Hero section with breaking news
 * - Featured stories section
 * - Latest stories grid
 * - Breaking ticker
 */

import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BreakingTicker from '@/components/BreakingTicker';
import ArticleCard from '@/components/ArticleCard';
import BoysSlideshow from '@/components/BoysSlideshow';
import { sampleArticles } from '@/lib/data';

export default function Home() {
  const featuredArticle = sampleArticles[0];
  const latestArticles = sampleArticles.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <BreakingTicker />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-secondary to-background py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="mb-4">
                <span className="breaking-badge">BREAKING NEWS</span>
              </div>
              <h1 className="headline mb-4">
                {featuredArticle.title}
              </h1>
              <p className="subheadline mb-6">
                {featuredArticle.excerpt}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href={`/article/${featuredArticle.id}`}>
                  <button className="bg-primary text-primary-foreground px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity cursor-pointer">
                    Read Full Story
                  </button>
                </Link>
                <Link href="/blog">
                  <button className="border border-primary text-primary px-6 py-3 rounded font-semibold hover:bg-primary/10 transition-colors cursor-pointer">
                    View All Stories
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Boys Slideshow */}
        <BoysSlideshow />

        {/* Featured Stories Section */}
        <section className="py-12 md:py-16 border-b border-border">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Featured Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* Ongoing Investigations Section */}
        <section className="py-12 md:py-16 bg-secondary/50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Ongoing Investigations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sampleArticles
                .filter((a) => a.category === 'investigation')
                .map((article) => (
                  <div
                    key={article.id}
                    className="bg-card border border-border rounded-lg p-6 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
                  >
                    <div className="mb-3">
                      <span className="investigation-badge">Investigation</span>
                    </div>
                    <h3 className="article-title mb-2">{article.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{article.excerpt}</p>
                    <div className="article-meta flex items-center justify-between">
                      <span>{article.author}</span>
                      <Link href={`/article/${article.id}`}>
                        <span className="text-primary hover:text-primary/80 transition-colors cursor-pointer">
                          Read more →
                        </span>
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-12 md:py-16 border-b border-border">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Have a Story to Tell?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Submit your story about your friends and watch it go through our rigorous review process. All submissions are reviewed by our editorial team before publication.
            </p>
            <Link href="/submit">
              <button className="bg-accent text-accent-foreground px-8 py-3 rounded font-semibold hover:opacity-90 transition-opacity cursor-pointer">
                Submit Your Story
              </button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}