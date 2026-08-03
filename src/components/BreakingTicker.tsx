import Link from 'next/link';
import { Zap } from 'lucide-react';
import { getBreakingNews } from '@/lib/data';

export default function BreakingTicker() {
  const news = getBreakingNews();

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6
    "
    >
      <section className="mb-10 -mx-4 border-y border-destructive/10 bg-destructive/5 sm:-mx-6">
        <div className="flex items-center">
          {/* Left Label */}
          <div className="z-10 flex shrink-0 items-center gap-2 border-r border-destructive/10 bg-background px-4 py-3">
            <Zap className="size-4 fill-destructive text-destructive" />
            <span className="font-semibold uppercase tracking-wide text-destructive">
              ব্রেকিং
            </span>
          </div>

          {/* Ticker */}
          <div className="ticker-wrapper flex-1">
            <div className="ticker-track">
              {[...news, ...news].map((item, index) => (
                <Link
                  key={`${item.id}-${index}`}
                  href={`/news/${item.slug}`}
                  className="ticker-item "
                >
                  <span className="size-1.5 rounded-full bg-destructive" />
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
