import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum";

export const returnExpirationDateByPayType = (
  payDate: string | Date,
  payType: AccountPayTypeEnum | null
): Date => {
  const expirationDate = new Date(payDate);

  switch (payType) {
    case AccountPayTypeEnum.SEMIANNUAL:
      expirationDate.setDate(expirationDate.getDate() + (30 * 6));
      break;
    case AccountPayTypeEnum.ANNUAL:
      expirationDate.setDate(expirationDate.getDate() + (30 * 12));
      break;
    default:
      expirationDate.setDate(expirationDate.getDate() + 30);
      break;
  }

  return expirationDate;
};
