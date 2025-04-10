import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum";

export const returnAmountByPayType = (
  payType: AccountPayTypeEnum | null | undefined,
  withNfe: boolean = false
): number => {
  if (payType === AccountPayTypeEnum.ANNUAL) {
    return withNfe ? 1940 : 1940;
  } else if (payType === AccountPayTypeEnum.SEMIANNUAL) {
    return withNfe ? 1025 : 1025;
  } else {
    return withNfe ? 180 : 180;
  }
};