import api from "../Interceptors/apiConfig";

export interface IUpdateClient {
  name?: string
  CPF?: string
  phone?: string | null
  email?: string
}

export async function updateClient(id: string, data: IUpdateClient): Promise<IUpdateClient> {
  const response = await api.patch(`/client/${id}`, data);
  return response.data;
}
