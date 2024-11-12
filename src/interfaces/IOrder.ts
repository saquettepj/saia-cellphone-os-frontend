import { IOrderItem } from "./IOrderItem";

export interface IOrder {
  id: string;
  companyId: string;
  clientId: string;
  employeeId: string;
  number: number;
  type: string;
  status: string;
  payDate: string;
  paymentMethod: string;
  price: number;
  description?: string;
  createdAt: string;
  orderItems: IOrderItem[];
}