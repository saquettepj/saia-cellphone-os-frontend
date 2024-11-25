import { getCompanyCookie } from "@/utils/getCompanyCookie";
import { NextRequest, NextResponse } from "next/server";

export function authenticateMiddleware(req: NextRequest) {
  const company = getCompanyCookie(req)
  const isAdmin = company?.accountType === 'ADMIN';

  if (!isAdmin) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}
