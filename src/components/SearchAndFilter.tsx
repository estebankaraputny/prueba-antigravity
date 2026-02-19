"use client";

import { useState } from 'react';
import { Search } from 'lucide-react';
import ContentCard from '@/components/ContentCard';
import { LawItem, NewsItem } from '@/data/mockData';
import { useTranslations } from 'next-intl';

type Props = {
  locale: string;
  type: 'law' | 'news';
  items: (LawItem | NewsItem)[];
};

const ITEMS_PER_PAGE = 9;

export default function SearchAndFilter({ locale, type, items }: Props) {
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const t = useTranslations('Search');
  const lang = locale as 'es' | 'en';

  const filteredItems = items.filter(item => {
    const title = item.title[lang].toLowerCase();
    const desc = type === 'law' 
      ? (item as LawItem).description[lang].toLowerCase() 
      : (item as NewsItem).summary[lang].toLowerCase();
    const q = query.toLowerCase();
    return title.includes(q) || desc.includes(q);
  });

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Search Input */}
      <div className="relative w-full max-w-2xl mb-12 group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-foreground/40 group-focus-within:text-primary transition-colors">
          <Search className="w-5 h-5" />
        </div>
        <input 
          type="text" 
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(ITEMS_PER_PAGE); // Reset count on search
          }}
          placeholder={t('placeholder')}
          className="w-full pl-12 pr-4 py-4 rounded-full bg-background border border-foreground/10 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 text-lg"
        />
      </div>

      {/* Grid */}
      {visibleItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {visibleItems.map((item) => (
            <ContentCard key={item.id} locale={locale} type={type} item={item as any} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center opacity-60 text-lg">
          {t('noResults')}
        </div>
      )}

      {/* Load More Button */}
      {hasMore && (
        <button 
          onClick={() => setVisibleCount(prev => prev + ITEMS_PER_PAGE)}
          className="mt-16 px-8 py-3 rounded-full border border-foreground/10 hover:border-primary/30 hover:bg-primary/5 font-semibold transition-all hover:-translate-y-0.5"
        >
          {t('loadMore')}
        </button>
      )}
    </div>
  );
}
