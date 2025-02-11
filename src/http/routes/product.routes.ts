import { ProductConditionEnum, ProductTypeEnum } from "@/i18n/enums/DataKeyEnum";
import api from "../Interceptors/apiConfig";
import { IProduct } from "@/interfaces/IProduct";

export interface ICreateProduct {
  cEAN?: string;
  NCM?: string;
  type: ProductTypeEnum;
  condition: ProductConditionEnum;
  description: string;
  price: number;
  cost: number;
  quantity: number;
  warrantyDays?: number,
  localization?: string;
  supplierId?: string;
}

export interface IUpdateProduct {
  cEAN?: string;
  NCM?: string;
  type?: ProductTypeEnum;
  condition?: ProductConditionEnum;
  description?: string;
  price?: number;
  cost?: number;
  quantity?: number;
  warrantyDays?: number,
  localization?: string;
  supplierId?: string;
}

export async function createProduct(data: ICreateProduct): Promise<IProduct> {
  const response = await api.post(`/product`, data);
  return response.data;
}

export async function deleteProduct(id: string): Promise<IProduct> {
  const response = await api.delete(`/product/${id}`);
  return response.data;
}

export async function updateProduct(id: string, data: IUpdateProduct): Promise<IProduct> {
  const response = await api.patch(`/product/${id}`, data);
  return response.data;
}