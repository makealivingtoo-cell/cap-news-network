/**
 * Cap News Network - Breaking Ticker Component
 * Design: Sleek Dark Newsroom Aesthetic
 * - Animated ticker tape for breaking news
 * - Teal accent color for breaking news badge
 */

import { breakingNews } from '@/lib/data';

export default function BreakingTicker() {
  return (
    <div className="bg-red-900/20 border-y border-red-600/30 py-3 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <div className="breaking-badge flex-shrink-0">BREAKING</div>
          <div className="overflow-hidden flex-1">
            <div className="flex gap-8 animate-scroll">
              {[...breakingNews, ...breakingNews].map((item, idx) => (
                <span key={idx} className="text-sm text-foreground whitespace-nowrap flex-shrink-0">
                  {item.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
