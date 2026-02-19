import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/routing';
import {Scale} from 'lucide-react';

export default function Footer({locale}: {locale?: string}) {
  const t = useTranslations('Footer');
  
  return (
    <footer className="border-t border-foreground/10 py-12 px-6 mt-12 bg-foreground/[0.02]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-primary dark:text-argentina-blue font-bold text-lg opacity-80">
          <Scale className="w-5 h-5" />
          <span>Argentina Legal</span>
        </div>
        <div className="flex flex-col items-center md:items-end text-sm opacity-60">
          <p>Gobierno de la República Argentina - {t('transparency')}</p>
          <p>&copy; {new Date().getFullYear()} {t('rights')}</p>
        </div>
      </div>
    </footer>
  );
}
