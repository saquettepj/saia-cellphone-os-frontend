import { ServiceStatusEnum } from "@/i18n/enums/DataKeyEnum";
import { IEmployee } from "./IEmployee";

export interface IService {
  id: string;
  orderItemId?: string;
  employeeId?: string;
  employee?: IEmployee;
  status?: ServiceStatusEnum;
  report?: string;
}