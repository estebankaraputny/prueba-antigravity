import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Solo interceptamos requets dentro de app/
  // Evitamos estáticos de Next.js (_next), imágenes, etc.
  matcher: ['/', '/(es|en)/:path*']
};
