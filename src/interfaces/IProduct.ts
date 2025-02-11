import { ProductConditionEnum, ProductTypeEnum } from "@/i18n/enums/DataKeyEnum";

export interface IProduct {
  id: string;
  companyId: string;
  cEAN?: string;
  NCM?: string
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