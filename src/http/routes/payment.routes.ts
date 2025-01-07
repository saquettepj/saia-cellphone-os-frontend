import api from "../Interceptors/apiConfig";

export interface IProcessPayment {
  selectedPaymentMethod: string;
  formData: any;
}

export interface IPaymentResponse {
  status: string;
  date_approved?: string;
  message: string;
  paymentId?: string;
  [key: string]: any;
}

interface IGetPaymentStatusResponse {
  id?: string | number
  status?: string
  date_approved?: string;
  status_detail?: string
  transaction_amount?: number
  payer_email?: string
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

export async function getPaymentStatus(): Promise<IGetPaymentStatusResponse> {
  const response = await api.get('/payment-status');
  return response.data;
}

