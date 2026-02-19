import {MOCK_LAWS} from '@/data/mockData';
import {getTranslations} from 'next-intl/server';
import {ArrowLeft, Calendar} from 'lucide-react';
import {Link} from '@/i18n/routing';
import {notFound} from 'next/navigation';
import ContentCard from '@/components/ContentCard';

export function generateStaticParams() {
  return MOCK_LAWS.map(law => ({id: law.id}));
}

export default async function LawDetailPage({params}: {params: Promise<{locale: string, id: string}>}) {
  const { locale, id } = await params;
  const lang = locale as 'es' | 'en';
  const t = await getTranslations({locale, namespace: 'Detail'});
  
  const law = MOCK_LAWS.find(l => l.id === id);
  if (!law) notFound();

  // Find similar laws (by category, excluding current)
  const similarLaws = MOCK_LAWS
    .filter(l => l.category === law.category && l.id !== law.id)
    .slice(0, 3);
    
  if (similarLaws.length < 3) {
    // Fill with others if not enough
    const others = MOCK_LAWS.filter(l => !similarLaws.includes(l) && l.id !== law.id).slice(0, 3 - similarLaws.length);
    similarLaws.push(...others);
  }

  const dateStr = new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(new Date(law.date));

  return (
    <div className="w-full relative animate-fade-in flex flex-col min-h-screen">
      {law.imageUrl && (
        <div className="absolute top-0 inset-x-0 h-[40vh] md:h-[50vh] z-0 overflow-hidden">
             {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={law.imageUrl} alt={law.title[lang]} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        </div>
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-12 md:pt-32 pb-20 w-full flex-1">
        <Link href="/leyes" className="inline-flex items-center gap-2 text-primary font-semibold hover:-translate-x-1 transition-transform mb-8 bg-background/50 backdrop-blur pb-1 pr-4 rounded-full">
          <ArrowLeft className="w-4 h-4" />
          {t('back')}
        </Link>
        
        <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-primary mb-6">
          <Calendar className="w-4 h-4" />
          {dateStr}
          <span className="w-1.5 h-1.5 rounded-full bg-argentina-sun"></span>
          <span className="text-foreground/70">{law.category}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8 text-balance text-foreground leading-[1.1]">
          {law.title[lang]}
        </h1>
        
        <div className="prose prose-lg dark:prose-invert prose-p:leading-relaxed max-w-none mb-16 text-foreground/80 font-medium">
          <p className="text-xl md:text-2xl leading-relaxed text-balance text-foreground border-l-4 border-primary pl-6 py-2 bg-foreground/5 rounded-r-xl">
            {law.description[lang]}
          </p>
          <div className="h-px bg-foreground/10 my-10"></div>
          
          {law.analytics && (
            <div className="flex flex-col gap-8 mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="bg-foreground/5 p-6 md:p-8 rounded-3xl border border-foreground/10 shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-primary flex items-center gap-3">
                  🏛️ {lang === 'es' ? 'Contexto Histórico' : 'Historical Context'}
                </h3>
                <p className="text-foreground/80 leading-relaxed text-base md:text-lg">
                  {law.analytics.historical[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-500/10 dark:bg-green-500/5 p-6 md:p-8 rounded-3xl border border-green-500/20 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <span className="text-8xl">✅</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-green-700 dark:text-green-500 flex items-center gap-3 relative z-10">
                    ✅ {lang === 'es' ? 'Ganancias y Beneficios' : 'Pros & Benefits'}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed text-base relative z-10">
                    {law.analytics.pros[lang]}
                  </p>
                </div>
                
                <div className="bg-red-500/10 dark:bg-red-500/5 p-6 md:p-8 rounded-3xl border border-red-500/20 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <span className="text-8xl">⚖️</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-red-700 dark:text-red-500 flex items-center gap-3 relative z-10">
                    ⚖️ {lang === 'es' ? 'Contras y Pérdidas' : 'Cons & Losses'}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed text-base relative z-10">
                    {law.analytics.cons[lang]}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sugerencias */}
      <div className="border-t border-foreground/10 bg-foreground/[0.02] py-20 relative z-10 w-full">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-foreground">{t('similarLaws')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similarLaws.map(m => (
              <ContentCard key={m.id} locale={locale} type="law" item={m as any} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
