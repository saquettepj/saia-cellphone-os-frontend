import api from "../Interceptors/authTokenInterceptor"

export interface CompanyData {
  CNPJ: string
  email: string
  name: string
  password: string
}

export interface CreateCompanyResponse {
  CNPJ: string
  email: string
  emailChecked: boolean
  name: string
}

export interface UpdateCompanyResponse {
  email: string
  name: string
}

export async function createCompany(data: CompanyData): Promise<CreateCompanyResponse> {
  const response = await api.post('/company', data)
  return response.data
}

export async function authenticateCompany(credentials: { CNPJ: string; password: string }) {
  const response = await api.post('/company/authenticate', credentials)
  return response.data
}

export async function updateCompany(data: Partial<CompanyData>): Promise<UpdateCompanyResponse> {
  const response = await api.patch('/company', data)
  return response.data
}

export async function updateCompanyPassword(passwordData: { password: string; newPassword: string }) {
  const response = await api.patch('/company/update-password', passwordData)
  return response.data
}

export async function deleteCompany(id: string) {
  const response = await api.delete(`/company/${id}`)
  return response.data
}
