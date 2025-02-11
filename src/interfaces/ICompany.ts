// src/interfaces/ICompany.ts
import { IProduct } from './IProduct';
import { IOrder } from './IOrder';
import { IClient } from './IClient';
import { IEmployee } from './IEmployee';
import { IAddress } from './IAddress';
import { IAccessToken } from './IAccessToken';
import { ISupplier } from './ISupplier';
import { AccountPayTypeEnum } from '@/i18n/enums/DataKeyEnum';
import { INfce } from './INfce';

export interface ICompany {
  id: string;
  accountType: string;
  CNPJ: string;
  email: string;
  emailChecked: boolean;
  name: string;
  createdAt: string;
  payDate: string;
  payType: AccountPayTypeEnum;
  withNfe?: boolean;
  termsDate: string;
  hasCost: boolean;
  textMessage: string;
  companyTerms?: string;
  lists?: string[];
  products?: IProduct[];
  orders?: IOrder[];
  clients?: IClient[];
  employees?: IEmployee[];
  suppliers?: ISupplier[];
  accessToken?: IAccessToken | null;
  address?: IAddress;
  nfces?: INfce[];
}
