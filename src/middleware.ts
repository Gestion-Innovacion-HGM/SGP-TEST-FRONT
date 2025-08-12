import { jwtDecode } from 'jwt-decode';
import createIntlMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';

import { auth } from '@/auth';

// define the locales that the app supports
const locales = ['es', 'en'];
// define the pages that are public and don't require authentication
const publicPages = ['/login'];

// create the middleware for the translations and the `locales` and `defaultLocale` options passed to it as arguments
const intlMiddleware = createIntlMiddleware({
  locales,
  localePrefix: 'as-needed',
  defaultLocale: 'es',
});

// create the middleware for authentication
const authMiddleware = auth(async (req) => {
  const loginUrl = new URL('/login', req.nextUrl.origin);

  // if the user is not authenticated, redirect them to the login page
  if (!req.auth && req.nextUrl.pathname !== '/login') {
    return Response.redirect(loginUrl);
  }

  // if the user is authenticated, redirect them to the dashboard if they are not an admin
  if (req.nextUrl.pathname === '/login' && req.auth) {
    return Response.redirect('/');
  }

  const user: {
    sub: string;
    exp: number;
    iat: number;
    roles: string[];
  } = jwtDecode(req.auth?.user?.accessToken as string);

  // if the user is an admin, allow them to access the admin pages
  if (
    req.nextUrl.pathname.includes('/admin') &&
    !user.roles.some((role) =>
      ['SUPERUSUARIO', 'MODERADOR', 'COORDINADOR'].includes(role)
    )
  ) {
    return Response.redirect(loginUrl);
  }

  // if the user is a admin, deny them access to the dashboard
  if (
    req.nextUrl.pathname.includes('/dashboard') &&
    user.roles.some((role) =>
      ['SUPERUSUARIO', 'MODERADOR', 'COORDINADOR'].includes(role)
    )
  ) {
    return Response.redirect(loginUrl);
  }

  return intlMiddleware(req);
});

// create the middleware for the public pages
export default function middleware(req: NextRequest) {
  const publicPathnameRegex = RegExp(
    `^(/(${locales.join('|')}))?(${publicPages
      .flatMap((p) => (p === '/' ? ['', '/'] : p))
      .join('|')})/?$`,
    'i'
  );
  const isPublicPage = publicPathnameRegex.test(req.nextUrl.pathname);

  // if the page is public, return the middleware for the translations and authentication
  // if the page is not public, return the middleware for authentication
  if (isPublicPage) {
    return intlMiddleware(req);
  } else {
    return (authMiddleware as any)(req);
  }
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
