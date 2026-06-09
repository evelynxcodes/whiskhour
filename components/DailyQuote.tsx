'use client';

import { getDailyQuote } from '@/lib/quotes';
import { Sparkles } from 'lucide-react';

export default function DailyQuote() {
  const quote = getDailyQuote();

  return (
    <div
      className="rounded-2xl p-6 relative overflow-hidden"
      style={{ backgroundColor: '#F7F2E8', border: '1px solid #EDE4D4' }}
    >
      <div
        className="absolute top-3 right-4 text-7xl leading-none select-none"
        style={{ color: '#EDE4D4', fontFamily: 'Georgia, serif' }}
      >
        &ldquo;
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={16} style={{ color: '#D9A25F' }} />
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#D9A25F' }}>
          Today&apos;s Brew
        </span>
      </div>

      <blockquote
        className="font-display text-lg leading-relaxed mb-4 relative z-10"
        style={{ color: '#2F2F2F' }}
      >
        {quote.text}
      </blockquote>

      <p className="text-sm font-medium" style={{ color: '#A8B8A2' }}>
        — {quote.author}
      </p>
    </div>
  );
}
