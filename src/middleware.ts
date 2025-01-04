import { NextRequest } from 'next/server';
import { authenticateMiddleware } from './http/middleware/authenticateMiddleware';
import { termsMiddleware } from './http/middleware/termsMiddleware';

export function middleware(req: NextRequest) {
  const url = req.nextUrl.pathname;

  if (url.startsWith('/super/')) {
    return authenticateMiddleware(req);
  }

  return termsMiddleware(req);
}

export const config = {
  matcher: [
    '/super/:path*',
    '/user/:path*',     
  ],
};