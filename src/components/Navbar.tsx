"use client";

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Link, usePathname} from '@/i18n/routing';
import {Scale, Globe, Menu, X} from 'lucide-react';

export default function Navbar({locale}: {locale: string}) {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 inset-x-0 h-16 bg-background/80 backdrop-blur-md border-b border-foreground/10 z-50 flex items-center justify-between px-4 md:px-6">
      <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-primary dark:text-argentina-blue font-bold text-lg hover:opacity-80 transition-opacity">
        <Scale className="w-6 h-6" />
        <span className="hidden sm:inline">Argentina Legal</span>
      </Link>

      <div className="hidden md:flex items-center gap-6">
        <Link href="/leyes" className="text-sm font-medium opacity-80 hover:opacity-100 transition-opacity">{t('laws')}</Link>
        <Link href="/noticias" className="text-sm font-medium opacity-80 hover:opacity-100 transition-opacity">{t('news')}</Link>
        <Link href="/sobre-nosotros" className="text-sm font-medium opacity-80 hover:opacity-100 transition-opacity">{t('about')}</Link>
        
        {/* Language Switcher */}
        <div className="flex items-center gap-3 border-l border-foreground/20 pl-6">
           <Globe className="w-4 h-4 opacity-50" />
           <Link href={pathname} locale="es" className={`text-sm font-bold transition-all ${locale === 'es' ? 'text-argentina-blue' : 'opacity-40 hover:opacity-80'}`}>ES</Link>
           <Link href={pathname} locale="en" className={`text-sm font-bold transition-all ${locale === 'en' ? 'text-argentina-blue' : 'opacity-40 hover:opacity-80'}`}>EN</Link>
        </div>
      </div>

      <button className="md:hidden p-2 text-foreground focus:outline-none" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
        {isOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-background/95 backdrop-blur-md border-b border-foreground/10 flex flex-col items-center py-6 gap-6 md:hidden shadow-2xl animate-in slide-in-from-top-2">
          <Link href="/leyes" onClick={() => setIsOpen(false)} className="text-lg font-medium opacity-80 hover:opacity-100 transition-opacity">{t('laws')}</Link>
          <Link href="/noticias" onClick={() => setIsOpen(false)} className="text-lg font-medium opacity-80 hover:opacity-100 transition-opacity">{t('news')}</Link>
          <Link href="/sobre-nosotros" onClick={() => setIsOpen(false)} className="text-lg font-medium opacity-80 hover:opacity-100 transition-opacity">{t('about')}</Link>
          
          <div className="flex items-center gap-6 mt-4 border-t border-foreground/10 pt-6 w-full justify-center">
             <Globe className="w-5 h-5 opacity-50" />
             <Link href={pathname} locale="es" onClick={() => setIsOpen(false)} className={`text-lg font-bold transition-all ${locale === 'es' ? 'text-argentina-blue' : 'opacity-40 hover:opacity-80'}`}>ES</Link>
             <Link href={pathname} locale="en" onClick={() => setIsOpen(false)} className={`text-lg font-bold transition-all ${locale === 'en' ? 'text-argentina-blue' : 'opacity-40 hover:opacity-80'}`}>EN</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
