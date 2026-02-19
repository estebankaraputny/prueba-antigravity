"use client";

import {Link} from '@/i18n/routing';
import {ArrowRight, Calendar, ImageOff} from 'lucide-react';
import {LawItem, NewsItem} from '@/data/mockData';
import {useState} from 'react';

type CardBaseProps = {
  locale: string;
  type: 'law' | 'news';
};

type ItemProps = 
  | (CardBaseProps & { type: 'law'; item: LawItem })
  | (CardBaseProps & { type: 'news'; item: NewsItem });

export default function ContentCard(props: ItemProps) {
  const {locale, type, item} = props;
  
  const lang = locale as 'es' | 'en';
  const title = item.title[lang];
  const description = type === 'law' ? (item as LawItem).description[lang] : (item as NewsItem).summary[lang];
  const dateStr = new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(new Date(item.date));
  const imageUrl = item.imageUrl;

  const [imgError, setImgError] = useState(false);

  const href = type === 'law' ? `/leyes/${item.id}` : `/noticias/${item.id}`;

  return (
    <Link 
      href={href} 
      className="group flex flex-col rounded-2xl bg-background border border-foreground/5 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
      
      {imageUrl && !imgError ? (
        <div className="w-full h-48 relative overflow-hidden bg-foreground/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            onError={() => setImgError(true)}
          />
        </div>
      ) : (
        <div className="w-full h-48 relative overflow-hidden bg-foreground/5 flex flex-col items-center justify-center text-foreground/30 gap-3 border-b border-foreground/5">
            <ImageOff className="w-8 h-8 opacity-50" />
            <span className="text-xs font-bold uppercase tracking-widest">{type === 'law' ? 'Documento Legal' : 'Boletín Oficial'}</span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider opacity-60 mb-3 text-primary">
          <Calendar className="w-3 h-3" />
          {dateStr}
          {type === 'law' && <span className="ml-auto px-2 py-0.5 rounded-full bg-foreground/10 text-foreground">{(item as LawItem).category}</span>}
        </div>
        
        <h3 className="text-xl font-bold mb-3 text-balance leading-tight group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="opacity-70 text-sm line-clamp-3 mb-6 flex-1">
          {description}
        </p>
        
        <div className="flex items-center gap-1 text-sm font-semibold text-primary opacity-80 group-hover:opacity-100 group-hover:gap-2 transition-all mt-auto pt-4 border-t border-foreground/5">
          {locale === 'en' ? 'Read more' : 'Leer más'} <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
