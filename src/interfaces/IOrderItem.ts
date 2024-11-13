import { IProduct } from "./IProduct";

export interface IOrderItem {
  id: string;
  product: IProduct;
  productId: string;
  quantity: number;
  initialQuantity: number;
}