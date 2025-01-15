import api from "../Interceptors/apiConfig";

export interface IEmailConfirmation {
  emailConfirmationCode: number
}

export interface ISendSupportEmail {
  text: string
}

export async function emailConfirmation(data: IEmailConfirmation): Promise<void> {
  const response = await api.patch(`/email/confirm`, data);
  return response.data;
}

export async function sendEmailConfirmation(): Promise<void> {
  const response = await api.post(`/email/send-confirmation`);
  return response.data;
}

export async function sendSupportEmail(data: ISendSupportEmail): Promise<void> {
  const response = await api.post(`/email/support`, data);
  return response.data;
}
