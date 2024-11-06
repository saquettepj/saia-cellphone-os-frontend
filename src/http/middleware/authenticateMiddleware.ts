import { ICompanyCookie } from "@/interfaces/cookies/ICompanyCookie";
import { NextRequest, NextResponse } from "next/server";

export function authenticateMiddleware(req: NextRequest) {
  const companyCookie = req.cookies.get('company');
  const company: ICompanyCookie = companyCookie ? JSON.parse(companyCookie.value) : null;
  const isAdmin = company?.accountType === 'ADMIN';

  if (!isAdmin) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}
