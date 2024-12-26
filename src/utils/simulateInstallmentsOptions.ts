import { SelectOption } from "@/components/SelectField";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { ILocale, translate } from "@/i18n/translate";

export const simulateInstallmentsOptions = (
  locale: ILocale,
  orderPrice?: number, 
  numberOfInstallments?: number, 
  interest = 0
): SelectOption[] => {
  if (!orderPrice || !numberOfInstallments) {
    return [];
  }

  const totalWithInterest = orderPrice * Math.pow(1 + interest / 100, numberOfInstallments);

  const installmentValue = totalWithInterest / numberOfInstallments;

  const options: SelectOption[] = [];

  options.push({
    value: '0',
    label: `${translate(locale, TranslationKeysEnum.TOTAL)}: ${totalWithInterest.toFixed(2)}`,
  });
  
  for (let i = 1; i <= numberOfInstallments; i++) {
    options.push({
      value: i + 1,
      label: `${translate(locale, TranslationKeysEnum.INSTALLMENT_LABEL)} ${i} ${translate(locale, TranslationKeysEnum.TOTAL_WITH_INTEREST_PREFIX)} ${installmentValue.toFixed(2)}`,
    });
  }

  return options;
};