import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum";

export const returnAmountByPayType = (
  payType: AccountPayTypeEnum | null | undefined,
  withNfe: boolean = false
): number => {
  if (payType === AccountPayTypeEnum.ANNUAL) {
    return withNfe ? 6 : 3;
  } else if (payType === AccountPayTypeEnum.SEMIANNUAL) {
    return withNfe ? 5 : 2;
  } else {
    return withNfe ? 4 : 1;
  }
};


/* export const returnAmountByPayType = (payType: AccountPayTypeEnum | null | undefined): number => {
  if (payType === AccountPayTypeEnum.ANNUAL) {
    return 2990
  } else if (payType === AccountPayTypeEnum.SEMIANNUAL) {
    return 1590
  } else {
    return 290
  }
};
 */