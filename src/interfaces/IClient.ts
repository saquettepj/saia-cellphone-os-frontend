import { IAddress } from "./IAddress";

export interface IClient {
  id: string;
  name: string;
  CPF: string;
  email?: string;
  phone?: string;
  address?: IAddress;
}