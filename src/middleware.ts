import { NextRequest } from 'next/server';
import { authenticateMiddleware } from './http/middleware/authenticateMiddleware';


export function middleware(req: NextRequest) {
  return authenticateMiddleware(req);
}

export const config = {
  matcher: ['/super/:path*'],
};


