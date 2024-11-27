import { IProduct } from "./IProduct";

export interface ISupplier {
  id: string;
  name: string;
  CNPJ: string;
  CEP: string;
  email?: string;
  phone?: string;
  products?: IProduct[]
}