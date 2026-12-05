import { NextResponse, type NextRequest } from 'next/server';
import { getCanonicalSlugFromLocalized, getLocalizedSlug } from '@/config/i18n-registry';
import { localeFromPath } from '@/locales/routing';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const locale = localeFromPath(pathname);
  const [, , slug, remainingSegment] = pathname.split('/');

  if (locale !== 'en' && slug && remainingSegment === undefined) {
    const toolSlug = getCanonicalSlugFromLocalized(slug, locale) ?? slug;
    const localizedSlug = getLocalizedSlug(toolSlug, locale);

    if (localizedSlug !== slug) {
      const destination = request.nextUrl.clone();
      destination.pathname = `/${locale}/${localizedSlug}`;
      return NextResponse.redirect(destination, 308);
    }
  }

  const headers = new Headers(request.headers);
  headers.set('x-pdfconverter-locale', locale);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
