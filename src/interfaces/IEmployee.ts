import { RoleEnum } from "@/i18n/enums/DataKeyEnum";

export interface IEmployee {
  id: string;
  name: string;
  CPF: string;
  phone?: string;
  role: RoleEnum;
}