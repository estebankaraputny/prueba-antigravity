import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/routing';
import {ArrowRight, FileText, Gavel, LineChart} from 'lucide-react';
import {MOCK_LAWS, MOCK_NEWS} from '@/data/mockData';
import ContentCard from '@/components/ContentCard';

export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
  const { locale } = await params;
  const t = await getTranslations({locale, namespace: 'HomePage'});

  const recentLaws = MOCK_LAWS.slice(0, 3);
  const recentNews = MOCK_NEWS.slice(0, 3);

  return (
    <div className="flex flex-col flex-1 w-full relative">
      <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-primary/10 via-background to-background -z-10 h-[600px] pointer-events-none" />
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-32 pb-24 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-argentina-blue/10 border border-argentina-blue/20 text-argentina-blue text-sm font-semibold mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-argentina-sun shadow-[0_0_10px_rgba(246,180,14,0.8)]"></span>
          Transparencia y Acceso a la Información
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-balance text-foreground leading-[1.1]">
          {t('title')}
        </h1>
        <p className="text-lg md:text-xl opacity-70 text-balance max-w-2xl mb-12">
          {t('subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/leyes" className="bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2">
            <Gavel className="w-5 h-5" />
            {t('seeAllLaws')}
          </Link>
          <Link href="/noticias" className="bg-foreground/5 hover:bg-foreground/10 text-foreground px-8 py-3.5 rounded-full font-medium transition-all flex items-center justify-center gap-2 border border-foreground/10 shadow-sm">
            <FileText className="w-5 h-5" />
            {t('seeAllNews')}
          </Link>
        </div>
      </section>
      
      {/* Recent Previews */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto space-y-24">
          
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
              <h2 className="text-3xl font-bold flex items-center gap-3"><Gavel className="text-primary" /> {t('highlightedLaws')}</h2>
              <Link href="/leyes" className="text-primary font-semibold hover:underline flex items-center gap-1">{t('seeAllLaws')} <ArrowRight className="w-4 h-4"/></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {recentLaws.map(m => <ContentCard key={m.id} locale={locale} type="law" item={m as any} />)}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
              <h2 className="text-3xl font-bold flex items-center gap-3"><FileText className="text-argentina-sun" /> {t('latestNews')}</h2>
              <Link href="/noticias" className="text-primary font-semibold hover:underline flex items-center gap-1">{t('seeAllNews')} <ArrowRight className="w-4 h-4"/></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {recentNews.map(m => <ContentCard key={m.id} locale={locale} type="news" item={m as any} />)}
            </div>
          </div>

        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="px-6 py-20 bg-foreground/[0.02] border-y border-foreground/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background shadow-sm border border-foreground/5 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <Gavel className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">+50 Leyes Recientes</h3>
            <p className="opacity-70 text-sm">Reformas y estatutos digitalizados y de acceso público.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background shadow-sm border border-foreground/5 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-argentina-blue/10 text-argentina-blue flex items-center justify-center mb-4">
              <LineChart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Datos Abiertos</h3>
            <p className="opacity-70 text-sm">Transparencia en tiempo real sobre la gestión gubernamental.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background shadow-sm border border-foreground/5 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-full bg-argentina-sun/10 text-argentina-sun flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">+50 Noticias Oficiales</h3>
            <p className="opacity-70 text-sm">Boletines y comunicados oficiales verificados al instante.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
