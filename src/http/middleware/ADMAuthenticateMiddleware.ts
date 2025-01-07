import { getCompanyCookie } from "@/utils/getCookie";
import { NextRequest, NextResponse } from "next/server";

export function ADMAuthenticateMiddleware(req: NextRequest) {
  const company = getCompanyCookie(req)
  
  const isAdmin = company?.accountType === 'ADMIN';

  if (!isAdmin) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}
