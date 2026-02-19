import {getTranslations} from 'next-intl/server';
import {Scale} from 'lucide-react';

export default async function AboutPage({params}: {params: Promise<{locale: string}>}) {
  const { locale } = await params;
  const t = await getTranslations({locale, namespace: 'AboutPage'});

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 w-full text-center animate-fade-in flex flex-col items-center">
      <div className="mb-10 p-6 rounded-full bg-argentina-blue/5 border border-argentina-blue/20 shadow-[0_0_30px_rgba(116,172,223,0.15)] inline-block relative">
        <div className="absolute inset-0 bg-argentina-blue/10 rounded-full animate-pulse"></div>
        <Scale className="w-16 h-16 text-argentina-blue relative z-10" />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8 text-balance">
        {t('title')}
      </h1>
      
      <div className="text-xl md:text-2xl opacity-80 font-medium leading-relaxed text-balance mb-8 max-w-3xl">
        <p className="mb-6">"{t('p1')}"</p>
      </div>
      
      <div className="text-lg opacity-60 leading-relaxed text-balance max-w-2xl bg-foreground/5 p-8 rounded-2xl border border-foreground/10">
        <p>{t('p2')}</p>
      </div>
    </div>
  );
}
