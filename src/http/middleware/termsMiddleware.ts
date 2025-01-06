import { getCompanyCookie, getSystemConfigCookie } from "@/utils/getCookie";
import { NextRequest, NextResponse } from "next/server";

export function termsMiddleware(req: NextRequest) {
  const company = getCompanyCookie(req);
  const systemConfig = getSystemConfigCookie(req);

  const isAdmin = company?.accountType === 'ADMIN';

  if (
    !isAdmin &&
    !!company &&
    !!systemConfig?.termsUpdateAt &&
    (!company?.termsDate || new Date(systemConfig.termsUpdateAt) > new Date(company.termsDate))
  ) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return undefined;
}
