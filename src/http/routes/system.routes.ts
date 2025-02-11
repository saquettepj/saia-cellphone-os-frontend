import { ISystemConfig } from "@/interfaces/ISystemConfig";
import api from "../Interceptors/apiConfig";

export interface IUpdateSystemConfig {
  terms?: string
  subscriptionAgreement?: string
  password: string
}

export interface IUpdateSystemReset {
  password: string
}

export async function getSystemConfig(): Promise<ISystemConfig> {
  const response = await api.get('/system-config')
  return response.data;
}

export async function updateSystemConfig(data: IUpdateSystemConfig): Promise<ISystemConfig> {
  const response = await api.patch('/system-config', data);
  return response.data;
}

export async function systemReset(data: IUpdateSystemReset): Promise<void> {
  const response = await api.post('/system-reset', data);
  return response.data;
}
