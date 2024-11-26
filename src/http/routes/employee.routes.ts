import api from "../Interceptors/apiConfig";
import { IEmployee } from "@/interfaces/IEmployee";

export interface ICreateEmployee {
  name: string
  CPF: string
  phone?: string | null
  role: string
}

export interface IUpdateEmployee {
  name?: string
  CPF?: string
  phone?: string | null
  role?: string
}

export async function createEmployee(data: ICreateEmployee): Promise<IEmployee> {
  const response = await api.post(`/employee`, data);
  return response.data;
}

export async function deleteEmployee(id: string): Promise<IEmployee> {
  const response = await api.delete(`/employee/${id}`);
  return response.data;
}

export async function updateEmployee(id: string, data: IUpdateEmployee): Promise<IEmployee> {
  const response = await api.patch(`/employee/${id}`, data);
  return response.data;
}
