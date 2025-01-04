import { ICompanyCookie } from "@/interfaces/cookies/ICompanyCookie";
import { ISystemConfigCookie } from "@/interfaces/cookies/ISystemConfigCookie";

export function getCompanyCookie(req: any): ICompanyCookie | null {
  const companyCookie = req.cookies.get('company');
  return companyCookie ? JSON.parse(companyCookie.value) : null;
}

export function getSystemConfigCookie(req: any): ISystemConfigCookie | null {
  const systemConfigCookie = req.cookies.get('systemConfig');
  return systemConfigCookie ? JSON.parse(systemConfigCookie.value) : null;
}
