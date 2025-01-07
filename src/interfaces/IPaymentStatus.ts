export interface IPaymentStatus {
  id?: string | number
  status?: string
  status_detail?: string
  transaction_amount?: number
  payer_email?: string
}