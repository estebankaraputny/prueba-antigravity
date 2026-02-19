import {MOCK_NEWS} from '@/data/mockData';
import {getTranslations} from 'next-intl/server';
import {FileText} from 'lucide-react';
import SearchAndFilter from '@/components/SearchAndFilter';

export default async function NoticiasPage({params}: {params: Promise<{locale: string}>}) {
  const { locale } = await params;
  const t = await getTranslations({locale, namespace: 'NewsPage'});

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 w-full animate-fade-in flex flex-col items-center">
      <div className="flex w-full items-center gap-6 mb-12 border-b border-foreground/10 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-argentina-sun/10 text-argentina-sun flex items-center justify-center shadow-inner shrink-0">
          <FileText className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">{t('title')}</h1>
          <p className="text-lg opacity-70 mt-2">{t('subtitle')}</p>
        </div>
      </div>
      
      <SearchAndFilter locale={locale} type="news" items={MOCK_NEWS as any} />
    </div>
  );
}
