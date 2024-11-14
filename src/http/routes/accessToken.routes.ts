import { IAccessToken } from "@/interfaces/IAccessToken";
import api from "../Interceptors/apiConfig";

export interface ICreateAccessToken {
  companyId?: string | null;
}

interface ICreateAccessTokenResponse {
  code: string;
  companyId?: string | null;
  activatedAt?: string | null;
}

export interface IUpdateAccessToken {
  companyId: string;
}

interface IGetAccessTokensResponse {
  accessTokens: IAccessToken[];
}

export async function createAccessToken(data: ICreateAccessToken): Promise<ICreateAccessTokenResponse> {
  const response = await api.post('/access-token', data || {});
  return response.data;
}

export async function updateAccessToken(id: string, data: IUpdateAccessToken): Promise<IUpdateAccessToken> {
  const response = await api.patch(`/access-token/${id}`, data);
  return response.data
}

export async function deleteAccessToken(id: string): Promise<void> {
  await api.delete(`/access-token/${id}`);
}

export async function getAccessTokens(): Promise<IGetAccessTokensResponse> {
  const response = await api.get('/access-token');
  return response.data;
}
