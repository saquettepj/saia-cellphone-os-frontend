import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum";

export const returnExpirationDateByPayType = (payDate: string | Date, payType: AccountPayTypeEnum | null): Date => {
  const expirationDate = new Date(payDate);

  if (payType === AccountPayTypeEnum.SEMIANNUAL) {
    expirationDate.setMonth(expirationDate.getMonth() + 6);
  } else if (payType === AccountPayTypeEnum.ANNUAL) {
    expirationDate.setFullYear(expirationDate.getFullYear() + 1);
  } else {
    expirationDate.setMonth(expirationDate.getMonth() + 1);
  }

  return expirationDate;
};
