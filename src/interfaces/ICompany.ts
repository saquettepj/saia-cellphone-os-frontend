// src/interfaces/ICompany.ts
import { IProduct } from './IProduct';
import { IOrder } from './IOrder';
import { IClient } from './IClient';
import { IEmployee } from './IEmployee';
import { IAddress } from './IAddress';
import { INfe } from './INfe';
import { IAccessToken } from './IAccessToken';

export interface ICompany {
  id: string;
  accountType: string;
  CNPJ: string;
  email: string;
  emailChecked: boolean;
  name: string;
  createdAt: Date;
  payDate: Date;
  termsDate: Date;
  products?: IProduct[];
  orders?: IOrder[];
  clients?: IClient[];
  employees?: IEmployee[];
  accessToken?: IAccessToken | null;
  addresses?: IAddress[];
  Nfes?: INfe[];
}
