import { ISimpleId } from "@/interfaces/ISimpleId";
import api from "../Interceptors/apiConfig";

import { OrderTypeEnum, OrderStatusEnum, PaymentMethodEnum, PaymentStatusEnum } from "@/i18n/enums/DataKeyEnum";

export interface ICreateOrderItemOnOrder {
  productId: string;
  quantity: number;
  discount?: number;
  employeeId?: number;
}

export interface IUpdateOrderItemOnOrder {
  id?: string;
  productId?: string;
  quantity?: number;
  discount?: number;
  employeeId?: number;
}

export interface ICreateOrder {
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
  amountPaid?: number,
  description?: string;
  orderItems: ICreateOrderItemOnOrder[];
}

export interface IUpdateOrder {
  IMEI?: string;
  clientId?: string;
  employeeId?: string;
  type?: OrderTypeEnum;
  status?: OrderStatusEnum;
  payDate?: string;
  paymentMethod?: PaymentMethodEnum;
  paymentStatus?: PaymentStatusEnum;
  firstDueDate?: string;
  dueDate?: number;
  numberOfInstallments?: number;
  interest?: number;
  amountPaid?: number,
  description?: string;
  orderItems?: IUpdateOrderItemOnOrder[];
}

export async function createOrder(data: ICreateOrder): Promise<ICreateOrder & {id: string}> {
  const response = await api.post('/order', data);
  return response.data;
}


export async function updateOrder(id: string, data: IUpdateOrder): Promise<IUpdateOrder> {
  const response = await api.patch(`/order/${id}`, data);
  return response.data;
}

export async function deleteOrder(id: string): Promise<ISimpleId> {
  const response = await api.delete(`/order/${id}`);
  return response.data;
}
