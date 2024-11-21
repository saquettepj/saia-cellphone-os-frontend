import { OrderStatusEnum, OrderTypeEnum, PaymentMethodEnum } from "@/i18n/enums/DataKeyEnum";
import { IOrderItem } from "./IOrderItem";

export interface IOrder {
  id: string;
  companyId: string;
  clientId: string;
  employeeId: string;
  number: number;
  type: OrderTypeEnum;
  status: OrderStatusEnum;
  payDate: string;
  paymentMethod: PaymentMethodEnum;
  price: number;
  description?: string;
  createdAt: string;
  orderItems: IOrderItem[];
}