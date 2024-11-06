import { NextRequest, NextResponse } from 'next/server';

export function authenticateMiddleware(req: NextRequest) {
  const accountTypeCookie = req.cookies.get('accountType');
  const isAdmin = accountTypeCookie?.value === 'ADMIN';

  if (!isAdmin) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}
