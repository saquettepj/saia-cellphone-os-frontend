import api from "../Interceptors/apiConfig";

export interface ICreateNfce {
  orderId: string;
  cEANDisabled?: boolean;
}

export interface ICreateNfceResponse {
  number?: string | null;
  chNFe?: string | null;
  nProt?: string | null;
  companyId?: string | null;
  clientId?: string | null;
  orderId?: string | null;
  createdAt?: Date | string;
}

export interface ICancelNfce {
  orderId: string;
  xJust: string;
}

export async function createNfce(data: ICreateNfce): Promise<ICreateNfceResponse> {
  const response = await api.post(`/nfce/create`, data);
  return response.data;
}

export async function cancelNfce(data: ICancelNfce) {
  const response = await api.patch(`/nfce/cancel`, data);
  return response.data;
}

