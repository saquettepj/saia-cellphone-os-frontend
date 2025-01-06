import api from "../Interceptors/apiConfig";

export interface IProcessPayment {
  selectedPaymentMethod: string;
  formData: any;
}

export interface IPaymentResponse {
  status: string;
  message: string;
  paymentId?: string;
  [key: string]: any;
}

export async function processPayment(data: IProcessPayment): Promise<IPaymentResponse> {
  try {
    const response = await api.post(`/process_payment`, data.formData, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
    
  } catch (error: any) {
    throw error
  }
}
