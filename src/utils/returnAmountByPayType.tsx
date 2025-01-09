import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum";

export const returnAmountByPayType = (payType: AccountPayTypeEnum | null | undefined): number => {
  if (payType === AccountPayTypeEnum.ANNUAL) {
    return 3
  } else if (payType === AccountPayTypeEnum.SEMIANNUAL) {
    return 2
  } else {
    return 1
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