import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

type DictionaryOfNames = {
  months: { [key: number]: TranslationKeysEnum };
  daysOfWeek: { [key: number]: TranslationKeysEnum };
};

export const returnDictionaryOfEnumNames = (): DictionaryOfNames => {
  return {
    months: {
      0: TranslationKeysEnum.MONTH_JANUARY,
      1: TranslationKeysEnum.MONTH_FEBRUARY,
      2: TranslationKeysEnum.MONTH_MARCH,
      3: TranslationKeysEnum.MONTH_APRIL,
      4: TranslationKeysEnum.MONTH_MAY,
      5: TranslationKeysEnum.MONTH_JUNE,
      6: TranslationKeysEnum.MONTH_JULY,
      7: TranslationKeysEnum.MONTH_AUGUST,
      8: TranslationKeysEnum.MONTH_SEPTEMBER,
      9: TranslationKeysEnum.MONTH_OCTOBER,
      10: TranslationKeysEnum.MONTH_NOVEMBER,
      11: TranslationKeysEnum.MONTH_DECEMBER,
    },
    daysOfWeek: {
      0: TranslationKeysEnum.DAY_SUNDAY,
      1: TranslationKeysEnum.DAY_MONDAY,
      2: TranslationKeysEnum.DAY_TUESDAY,
      3: TranslationKeysEnum.DAY_WEDNESDAY,
      4: TranslationKeysEnum.DAY_THURSDAY,
      5: TranslationKeysEnum.DAY_FRIDAY,
      6: TranslationKeysEnum.DAY_SATURDAY,
    },
  };
};
