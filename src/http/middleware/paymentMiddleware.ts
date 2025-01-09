import { getCompanyCookie } from "@/utils/getCookie";
import { returnExpirationDateByPayType } from "@/utils/returnExpireDateByPayType";
import { NextRequest, NextResponse } from "next/server";

export function paymentMiddleware(req: NextRequest) {
  const company = getCompanyCookie(req);
  const isAdmin = company?.accountType === 'ADMIN';
  let hasFreePass = false;

  if (!isAdmin) {
    if (!!company?.accessTokenActivatedAt) {
      const referenceDateNow = new Date();
      const accessTokenActivatedAt = new Date(company.accessTokenActivatedAt);
      const oneWeekLater = new Date(accessTokenActivatedAt);
      oneWeekLater.setDate(accessTokenActivatedAt.getDate() + 7);

      if (oneWeekLater > referenceDateNow) {
        hasFreePass = true;
      }
    }

    if (!hasFreePass && !company?.payDate) {
      return NextResponse.redirect(new URL('/payment', req.url));
    }

    if (!hasFreePass && company?.payDate) {
      const referenceDateNow = new Date();
      const expirationDate = returnExpirationDateByPayType(company?.payDate, company?.payType || null)

      if (expirationDate < referenceDateNow) {
        return NextResponse.redirect(new URL('/payment', req.url));
      }
    }
  }

  return undefined;
}
