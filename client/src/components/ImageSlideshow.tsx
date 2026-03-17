/**
 * Cap News Network - Image Slideshow Component
 * Design: Sleek Dark Newsroom Aesthetic
 * - Auto-rotating slideshow with featured story images
 * - Navigation buttons and indicators
 * - Smooth transitions
 */

import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Article } from '@/lib/types';

interface ImageSlideshowProps {
  articles: Article[];
}

export default function ImageSlideshow({ articles }: ImageSlideshowProps) {
  const articlesWithImages = articles.filter((a) => a.imageUrl);

  if (articlesWithImages.length === 0) {
    return null;
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % articlesWithImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay, articlesWithImages.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + articlesWithImages.length) % articlesWithImages.length);
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % articlesWithImages.length);
    setIsAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const currentArticle = articlesWithImages[currentIndex];

  return (
    <div className="relative w-full h-96 md:h-[500px] bg-black rounded-lg overflow-hidden group">
      {/* Slideshow Container */}
      <div className="relative w-full h-full">
        {articlesWithImages.map((article, index) => (
          <div
            key={article.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
              <div className="mb-3">
                <span className="breaking-badge">{article.category.toUpperCase()}</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-bold mb-2 line-clamp-2">
                {article.title}
              </h2>
              <p className="text-sm md:text-base text-gray-200 mb-4 line-clamp-2">
                {article.excerpt}
              </p>
              <Link href={`/article/${article.id}`}>
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded font-semibold hover:opacity-90 transition-opacity cursor-pointer">
                  Read Story
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition-colors opacity-0 group-hover:opacity-100 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition-colors opacity-0 group-hover:opacity-100 z-10"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {articlesWithImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-primary w-8'
                : 'bg-white/50 hover:bg-white/75 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Auto-play toggle */}
      <button
        onClick={() => setIsAutoPlay(!isAutoPlay)}
        className="absolute top-4 right-4 bg-black/50 hover:bg-black/75 text-white px-3 py-1 rounded text-sm transition-colors opacity-0 group-hover:opacity-100"
      >
        {isAutoPlay ? '⏸' : '▶'}
      </button>
    </div>
  );
}
