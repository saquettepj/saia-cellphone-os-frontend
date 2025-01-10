import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum";
import { returnExpirationDateByPayType } from "./returnExpireDateByPayType";

export const returnRemainingSubDays = (
  payDate: string | Date | null | undefined,
  payType: AccountPayTypeEnum | null | undefined,
): number | void => {
  if (payDate && payType) {
    const referenceDateNow = new Date();
    const expirationDate = returnExpirationDateByPayType(payDate, payType)

    const differenceInHours = Math.max((expirationDate.getTime() - referenceDateNow.getTime()) / (60 * 60 * 1000), 0);
    const differenceInDays = Math.floor(differenceInHours / 24);

    return differenceInDays
  }

  return undefined
};
