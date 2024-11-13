import api from "../Interceptors/apiConfig";

export interface IUpdateOrderItem {
  quantity?: number
}

export async function updateOrderItem(id: string, data: IUpdateOrderItem): Promise<IUpdateOrderItem> {
  const response = await api.patch(`/order-item/${id}`, data);
  return response.data;
}
