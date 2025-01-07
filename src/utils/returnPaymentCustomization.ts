import { IPaymentBrickCustomization } from "@mercadopago/sdk-react/esm/bricks/payment/type";

export const returnPaymentCustomization = (): IPaymentBrickCustomization => ({
  paymentMethods: {
    creditCard: "all",
    debitCard: "all",
    bankTransfer: ["pix"],
  },
  visual: {
    hideFormTitle: true,
    hidePaymentButton: false,
    style: {
      customVariables: {
        borderRadiusMedium: '10px'
      }
    }
  },
});