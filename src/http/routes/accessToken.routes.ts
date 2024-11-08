import { IAccessToken } from "@/interfaces/IAccessToken";
import api from "../Interceptors/apiConfig";

interface ICreateAccessTokenResponse {
  code: string;
  companyId?: string | null;
  activatedAt?: string | null;
}

interface IUpdateAccessTokenData {
  companyId: string;
}

interface IGetAccessTokensResponse {
  accessTokens: IAccessToken[];
}

export async function createAccessToken(data?: { companyId?: string }): Promise<ICreateAccessTokenResponse> {
  const response = await api.post('/access-token', data || {});
  return response.data;
}

export async function updateAccessToken(id: string, data: IUpdateAccessTokenData): Promise<void> {
  await api.patch(`/access-token/${id}`, data);
}

export async function deleteAccessToken(id: string): Promise<void> {
  await api.delete(`/access-token/${id}`);
}

export async function getAccessTokens(): Promise<IGetAccessTokensResponse> {
  const response = await api.get('/access-token');
  return response.data;
}
