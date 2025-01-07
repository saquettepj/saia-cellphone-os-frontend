import { NextRequest, NextResponse } from 'next/server';
import { termsMiddleware } from './http/middleware/termsMiddleware';
import { paymentMiddleware } from './http/middleware/paymentMiddleware';
import { ADMAuthenticateMiddleware } from './http/middleware/ADMAuthenticateMiddleware';

export function middleware(req: NextRequest) {
  const url = req.nextUrl.pathname;

  if (url.startsWith('/super/')) {
    return ADMAuthenticateMiddleware(req);
  }

  if (url.startsWith('/user/')) {
    const termsResponse = termsMiddleware(req);
    if (termsResponse) return termsResponse;

    const paymentResponse = paymentMiddleware(req);
    if (paymentResponse) return paymentResponse;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/super/:path*',
    '/user/:path*',
  ],
};
