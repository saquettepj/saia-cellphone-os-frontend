import { ISystemConfig } from "@/interfaces/ISystemConfig";
import api from "../Interceptors/apiConfig";

export interface IUpdateSystemConfig {
  terms?: string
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

