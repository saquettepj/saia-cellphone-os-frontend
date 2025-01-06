import { NextRequest, NextResponse } from 'next/server';
import { authenticateMiddleware } from './http/middleware/authenticateMiddleware';
import { termsMiddleware } from './http/middleware/termsMiddleware';
import { paymentMiddleware } from './http/middleware/paymentMiddleware';

export function middleware(req: NextRequest) {
  const url = req.nextUrl.pathname;

  if (url.startsWith('/super/')) {
    return authenticateMiddleware(req);
  }

  if (url.startsWith('/user/')) {
    const termsResponse = termsMiddleware(req);
    if (termsResponse) return termsResponse;

    if (!url.startsWith('/user/payment')) {
      console.log('Caiu')
      const paymentResponse = paymentMiddleware(req);
      if (paymentResponse) return paymentResponse;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/super/:path*',
    '/user/:path*',
  ],
};
