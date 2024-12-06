import { IProduct } from "./IProduct";
import { IService } from "./IService";

export interface IOrderItem {
  id: string;
  product: IProduct;
  productId: string;
  quantity: number;
  discount: number;
  initialQuantity: number;
  service?: IService;
}