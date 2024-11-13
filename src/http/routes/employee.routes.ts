import api from "../Interceptors/apiConfig";

export interface IUpdateEmployee {
  name?: string
  CPF?: string
  phone?: string | null
  role?: string
}

export async function updateEmployee(id: string, data: IUpdateEmployee): Promise<IUpdateEmployee> {
  const response = await api.patch(`/employee/${id}`, data);
  return response.data;
}
