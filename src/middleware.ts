import { type NextRequest, NextResponse } from 'next/server';
import { hasValidSessionCookie } from '@/utils/supabase/middleware';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  detectLocaleFromAcceptLanguage,
  isValidLocale,
  stripLocaleFromPath,
} from '@/i18n/config';

// Initialize Redis and Ratelimit if env vars are present
const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

let ratelimit: Ratelimit | null = null;
if (redisUrl && redisToken) {
  ratelimit = new Ratelimit({
    redis: new Redis({ url: redisUrl, token: redisToken }),
    limiter: Ratelimit.slidingWindow(30, '10 s'),
    analytics: true,
  });
}

const EXCLUDED_PREFIXES = ['/admin', '/api', '/_next', '/images', '/preview'];
const EXCLUDED_EXACT_PATHS = ['/robots.txt', '/sitemap.xml', '/rss.xml', '/favicon.ico'];

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isPrefetch =
    request.headers.get('purpose') === 'prefetch' ||
    request.headers.get('x-middleware-prefetch') === '1';
  const isAdminRoute = pathname.startsWith('/admin');

  // 1. Rate Limiting Check (Protection anti-DDoS / Brute force sur routes publiques)
  if (ratelimit && !isAdminRoute && !isPrefetch) {
    const nfIp = request.headers.get('x-nf-client-connection-ip');
    const forwardedFor = request.headers.get('x-forwarded-for');
    const ip =
      nfIp?.trim() ||
      (forwardedFor ? forwardedFor.split(',')[0].trim() : (request as any).ip ?? '127.0.0.1');

    const { success, limit, reset, remaining } = await ratelimit.limit(`ratelimit_${ip}`);

    if (!success) {
      const isRSC =
        request.headers.get('rsc') === '1' || request.nextUrl.searchParams.has('_rsc');
      if (isRSC || request.headers.get('accept')?.includes('application/json')) {
        return NextResponse.json(
          { error: 'Too Many Requests', retryAfter: Math.ceil((reset - Date.now()) / 1000) },
          {
            status: 429,
            headers: {
              'X-RateLimit-Limit': limit.toString(),
              'X-RateLimit-Remaining': remaining.toString(),
              'X-RateLimit-Reset': reset.toString(),
              'Retry-After': Math.ceil((reset - Date.now()) / 1000).toString(),
            },
          }
        );
      }

      return new NextResponse(
        `<!DOCTYPE html><html><head><title>429 Too Many Requests</title><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="font-family: system-ui; text-align: center; padding: 2rem; background: #f9fafb;"><h1 style="color: #ef4444;">Access temporarily blocked</h1><p>You have sent too many requests in a short time.</p><p>For security reasons, please wait a few seconds before trying again.</p></body></html>`,
        {
          status: 429,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-RateLimit-Limit': limit.toString(),
            'X-RateLimit-Remaining': remaining.toString(),
            'X-RateLimit-Reset': reset.toString(),
            'Retry-After': Math.ceil((reset - Date.now()) / 1000).toString(),
          },
        }
      );
    }
  }

  // 2. Session check & admin guard
  const hasSession = hasValidSessionCookie(request);

  if (
    isAdminRoute &&
    !pathname.startsWith('/admin/login') &&
    !pathname.startsWith('/admin/setup')
  ) {
    if (!hasSession) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/admin/login';
      return NextResponse.redirect(loginUrl);
    }
  }

  // 3. Bypass locale rewriting/redirection for excluded routes and static assets
  const isExcluded =
    EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    EXCLUDED_EXACT_PATHS.includes(pathname) ||
    /\.(?:svg|png|jpg|jpeg|gif|webp|ico|xml|txt|php|css|js|woff|woff2|json)$/i.test(pathname);

  if (isExcluded) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-pathname', pathname);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // 4. Never redirect Next.js Server Action POST requests
  const isServerActionPost =
    request.method === 'POST' && request.headers.has('next-action');

  if (isServerActionPost) {
    const { locale: pathLocale, pathWithoutLocale } = stripLocaleFromPath(pathname);
    const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
    const effectiveLocale =
      pathLocale || (isValidLocale(cookieLocale) ? cookieLocale : DEFAULT_LOCALE);

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-locale', effectiveLocale);
    requestHeaders.set('x-pathname', pathWithoutLocale);
    requestHeaders.set('x-full-pathname', pathname);

    if (pathLocale) {
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = pathWithoutLocale;
      return NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } });
    }
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // 5. Handle locale prefix routing on public storefront routes
  const { locale, pathWithoutLocale } = stripLocaleFromPath(pathname);

  if (locale) {
    if (pathWithoutLocale.startsWith('/account') && !hasSession) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = `/${locale}/login`;
      return NextResponse.redirect(loginUrl);
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-locale', locale);
    requestHeaders.set('x-pathname', pathWithoutLocale);
    requestHeaders.set('x-full-pathname', pathname);

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = pathWithoutLocale;

    const response = NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
    response.cookies.set(LOCALE_COOKIE_NAME, locale, {
      path: '/',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  }

  // 6. Redirect unprefixed public storefront URLs to preferred locale prefix
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  const targetLocale = isValidLocale(cookieLocale)
    ? cookieLocale
    : detectLocaleFromAcceptLanguage(request.headers.get('accept-language')) || DEFAULT_LOCALE;

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = pathname === '/' ? `/${targetLocale}` : `/${targetLocale}${pathname}`;

  return NextResponse.redirect(redirectUrl, 307);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|xml|txt|php|css|js|woff|woff2|json)$).*)',
  ],
};
