import { Link } from 'wouter';
import { Clock, Newspaper } from 'lucide-react';
import { Article } from '@/lib/types';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const badgeClass =
    article.category === 'breaking'
      ? 'breaking-badge'
      : article.category === 'investigation'
      ? 'investigation-badge'
      : 'confirmed-badge';

  return (
    <Link href={`/article/${article.id}`}>
      <article className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 cursor-pointer">
        <div className="relative h-60 w-full overflow-hidden bg-secondary">
          {article.imageUrl ? (
            <img
              src={article.imageUrl}
              alt={article.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary to-card">
              <div className="text-center text-muted-foreground">
                <Newspaper className="mx-auto mb-2 h-10 w-10" />
                <p>No image</p>
              </div>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="mb-4">
            <span className={badgeClass}>{article.category.toUpperCase()}</span>
          </div>

          <h3 className="article-title mb-3 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>

          <p className="mb-4 text-muted-foreground line-clamp-3">
            {article.excerpt}
          </p>

          <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
            <span>{article.author}</span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {formatTimeAgo(article.publishedAt || article.createdAt)}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {article.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-secondary px-2 py-1 text-xs text-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}