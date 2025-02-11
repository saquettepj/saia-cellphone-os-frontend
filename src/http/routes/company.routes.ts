import { ICheckList } from "@/interfaces/ICheckList";
import api from "../Interceptors/apiConfig";
import { ICompany } from "@/interfaces/ICompany";
import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum";

interface ICreateCompany {
  CNPJ: string;
  email: string;
  name: string;
  password: string;
}

export interface IUpdateCompany {
  email?: string;
  name?: string;
}

export interface IUpdateCompanyPassword {
  CNPJ: string;
  currentPassword: string;
  newPassword: string;
  passwordConfirmation: string;
}

export interface IUpdateForgotCompanyPassword {
  CNPJ: string,
  email: string
}

export interface IResetCompanyPassword {
  token: string,
}

interface ICreateCompanyResponse {
  CNPJ: string;
  email: string;
  emailChecked: boolean;
  name: string;
}

interface IAuthenticateCompanyResponse {
  company: {
    id: string
    name: string
    email: string
    accountType: string
    payType: AccountPayTypeEnum | null
    withNfe: boolean | null,
    payDate: string | null,
		termsDate: string | null
    accessTokenActivatedAt: Date | null
  }
  token: string
}

interface IGetCompaniesResponse {
  companies: ICompany[]
}

interface IGetCompanyResponse {
  company: ICompany
}

export interface ISuperUpdateCompany {
  CNPJ?: string
  email?: string
  name?: string
  emailChecked?: boolean
  payType?: string | null
  withNfe?: boolean | null
  payDate?: string | null
}

export interface IDeleteCompany {
  password: string
}

interface IUpdateCompanyListsResponse {
  lists: string[]
}

export interface IUpdateCompanyHasCost {
  hasCost?: boolean
}

export interface IUpdateCompanyTextMessage {
  textMessage?: string
}

export interface IUpdateCompanyTerms {
  companyTerms?: string
}

export async function createCompany(data: ICreateCompany): Promise<ICreateCompanyResponse> {
  const response = await api.post('/company', data);
  return response.data;
}

export async function updateCompany(data: Partial<IUpdateCompany>): Promise<IUpdateCompany> {
  const response = await api.patch(`/company`, data);
  return response.data;
}

export async function authenticateCompany(credentials: { CNPJ: string; password: string }): Promise<IAuthenticateCompanyResponse> {
  const response = await api.post('/company/authenticate', credentials);
  return response.data;
}

export async function changePasswordSendEmailRequest() {
  const response = await api.post('/company/change-password-email-request');
  return response.data;
}

export async function verifyPasswordChangeLink(token?: string | null) {
  const response = await api.post('/company/verify-link', { token });
  return response.data;
}

export async function updateCompanyPassword(passwordData: IUpdateCompanyPassword) {
  const response = await api.patch('/company/update-password', passwordData);
  return response.data;
}

export async function updateForgotCompanyPassword(data: IUpdateForgotCompanyPassword) {
  const response = await api.patch('/company/forgot-password', data);
  return response.data;
}

export async function resetCompanyPassword(data: IResetCompanyPassword) {
  const response = await api.post('/generic-list', data);
  return response.data;
}

export async function superDeleteCompany(id: string, data: IDeleteCompany): Promise<void> {
  const response = await api.delete(`/company/${id}`, {data});
  return response.data;
}

export async function getCompany(id: string): Promise<IGetCompanyResponse> {
  const response = await api.get(`/company/${id}`);
  return response.data;
}

export async function getCompanies(): Promise<IGetCompaniesResponse> {
  const response = await api.get('/company');
  return response.data;
}

export async function updateCheckList(data: ICheckList[]): Promise<IUpdateCompanyListsResponse> {
  const serializedLists = data.map((item) => JSON.stringify(item));

  const entity = {
    lists: serializedLists
  }

  const response = await api.patch('/company/update-lists', entity);
  return response.data;
}

export async function superUpdateCompany(id: string, data: Partial<ISuperUpdateCompany>): Promise<ISuperUpdateCompany> {
  const response = await api.patch(`/super/company/${id}`, data);
  return response.data;
}

export async function updateCompanyHasCost(data: IUpdateCompanyHasCost) {
  const response = await api.patch('/company/update-has-cost', data);
  return response.data;
}

export async function updateCompanyTextMessage(data: IUpdateCompanyTextMessage) {
  const response = await api.patch('/company/update-text-message', data);
  return response.data;
}

export async function updateCompanyTerms(data: IUpdateCompanyTerms) {
  const response = await api.patch('/company/update-terms', data)
  return response.data
}

export async function updateCompanyTermsDate() {
  const response = await api.patch('/company/update-terms-date');
  return response.data;
}

