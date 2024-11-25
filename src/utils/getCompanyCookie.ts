import { ICompanyCookie } from "@/interfaces/cookies/ICompanyCookie";

export function getCompanyCookie(req: any): ICompanyCookie | null {
  const companyCookie = req.cookies.get('company');
  return companyCookie ? JSON.parse(companyCookie.value) : null;
}
