import axios from 'axios'

const BASE_URL = "http://localhost:3000"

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

/* export interface ICompany {
  id: string
  CNPJ: string
  email: string
  emailChecked: boolean
  name: string
  accountType: string
  products?: Product[]
  orders?: Order[]
  clients?: Client[]
  employees?: Employee[]
  accessToken?: AccessToken | null
  Nfes?: Nfe[] | null
  addresses?: Address[] | null
  createdAt: string
} */

/* export interface GetCompanyResponse {
  companies: Partial<ICompany>[]
} */

export async function createCompany(data: CompanyData): Promise<CreateCompanyResponse> {
  const response = await axios.post(`${BASE_URL}/company`, data)
  return response.data
}

export async function authenticateCompany(credentials: { email: string; password: string }) {
  const response = await axios.post(`${BASE_URL}/company/authenticate`, credentials)
  return response.data
}

/* export async function getCompany(token: string): Promise<GetCompanyResponse> {
  const response = await axios.get(`${BASE_URL}/company`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data
} */

export async function updateCompany(data: Partial<CompanyData>, token: string): Promise<UpdateCompanyResponse> {
  const response = await axios.patch(`${BASE_URL}/company`, data, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data
}

export async function updateCompanyPassword(
  passwordData: { password: string; newPassword: string },
  token: string
) {
  const response = await axios.patch(`${BASE_URL}/company/update-password`, passwordData, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data
}

export async function deleteCompany(id: string, token: string) {
  const response = await axios.delete(`${BASE_URL}/company/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data
}
