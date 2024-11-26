import { IClient } from "@/interfaces/IClient";
import api from "../Interceptors/apiConfig";
import { IAddress, IAddressWithOutId } from "@/interfaces/IAddress";

export interface ICreateClientWithAddress {
  name: string
  CPF: string
  email: string
  phone?: string
  address?: IAddressWithOutId
}

export interface IUpdateClient {
  name?: string
  CPF?: string
  email?: string
  phone?: string
}

export async function createClient(data: ICreateClientWithAddress): Promise<IClient> {
  const response = await api.post(`/client`, data);
  return response.data;
}

export async function deleteClient(id: string): Promise<IClient> {
  const response = await api.delete(`/client/${id}`);
  return response.data;
}

export async function updateClient(id: string, data: IUpdateClient): Promise<IClient> {
  const response = await api.patch(`/client/${id}`, data);
  return response.data;
}
