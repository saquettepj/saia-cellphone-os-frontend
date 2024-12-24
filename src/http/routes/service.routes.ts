import api from "../Interceptors/apiConfig";
import { IService } from "@/interfaces/IService";

export interface IUpdateService{
  orderItemId: string
  status?: string | null
  report?: string | null
}

export async function updateService(id: string, data: IUpdateService): Promise<IService> {
  const response = await api.patch(`/service/${id}`, data);
  return response.data;
}
