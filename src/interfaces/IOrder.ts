import { OrderStatusEnum, OrderTypeEnum, PaymentMethodEnum, PaymentStatusEnum } from "@/i18n/enums/DataKeyEnum";
import { IOrderItem } from "./IOrderItem";
import { INfce } from "./INfce";

export interface IOrder {
  id: string;
  number: number;
  IMEI?: string;
  clientId: string;
  employeeId: string;
  type: OrderTypeEnum;
  status: OrderStatusEnum;
  payDate?: string;
  paymentMethod: PaymentMethodEnum;
  paymentStatus: PaymentStatusEnum;
  firstDueDate?: string;
  dueDate?: number;
  numberOfInstallments?: number;
  interest?: number;
  amountPaid?: number;
  description?: string;
  createdAt: string;
  orderItems: IOrderItem[];
  nfce?: INfce
}