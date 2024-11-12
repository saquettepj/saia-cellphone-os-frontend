import api from "../Interceptors/apiConfig";

export interface IUpdateOrder {
  companyId: string;
  clientId?: string;
  employeeId?: string;
  number?: number;
  type?: string;
  status?: string;
  payDate?: string;
  paymentMethod?: string;
  price?: number;
  description?: string;
}

export async function updateOrder(id: string, data: IUpdateOrder): Promise<IUpdateOrder> {
  const response = await api.patch(`/order/${id}`, data);
  return response.data;
}
