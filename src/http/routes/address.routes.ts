import { IAddress } from "@/interfaces/IAddress";
import api from "../Interceptors/apiConfig";

export interface ICreateClientAddress {
  country?: string
  city?: string
  state?: string
  neighborhood?: string
  street?: string
  streetNumber?: string
  zipCode?: string
  clientId: string
}

export interface IUpdateClientAddress {
  country?: string
  city?: string
  state?: string
  neighborhood?: string
  street?: string
  streetNumber?: string
  zipCode?: string
  clientId: string
}

export interface ICreateCompanyAddress {
  country?: string
  city?: string
  state?: string
  neighborhood?: string
  street?: string
  streetNumber?: string
  zipCode?: string
}

export interface IUpdateCompanyAddress {
  country?: string
  city?: string
  state?: string
  neighborhood?: string
  street?: string
  streetNumber?: string
  zipCode?: string
}

export async function createClientAddress(data: ICreateClientAddress): Promise<IAddress> {
  const response = await api.post(`/address`, data);
  return response.data;
}

export async function updateClientAddress(data: IUpdateClientAddress): Promise<IAddress> {
  const response = await api.patch(`/address`, data);
  return response.data;
}

export async function createCompanyAddress(data: ICreateCompanyAddress): Promise<IAddress> {
  const response = await api.post(`/address`, data);
  return response.data;
}

export async function updateCompanyAddress(data: IUpdateCompanyAddress): Promise<IAddress> {
  const response = await api.patch(`/address`, data);
  return response.data;
}

