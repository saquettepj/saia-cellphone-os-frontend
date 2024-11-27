import api from "../Interceptors/apiConfig";
import { ISupplier } from "@/interfaces/ISupplier";

export interface ICreateSupplier {
  name: string;
  CNPJ: string;
  CEP: string;
  email?: string;
  phone?: string;
}

export interface IUpdateSupplier {
  name?: string;
  CNPJ?: string;
  CEP?: string;
  email?: string;
  phone?: string;
}

export async function createSupplier(data: ICreateSupplier): Promise<ISupplier> {
  const response = await api.post(`/supplier`, data);
  return response.data;
}

export async function deleteSupplier(id: string): Promise<ISupplier> {
  const response = await api.delete(`/supplier/${id}`);
  return response.data;
}

export async function updateSupplier(id: string, data: IUpdateSupplier): Promise<ISupplier> {
  const response = await api.patch(`/supplier/${id}`, data);
  return response.data;
}
