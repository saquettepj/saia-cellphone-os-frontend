import { TranslationKeysEnum } from "./enums/TranslationKeysEnum";
import { en } from "./languages/en";
import { ptBR } from "./languages/pt-br";

const completeTranslations = <T extends Record<TranslationKeysEnum, string>>(translations: Partial<T>): T => {
  return Object.values(TranslationKeysEnum).reduce((acc, key) => {
    acc[key] = translations[key] || "TRANSLATION ERROR";
    return acc;
  }, {} as T);
};

const translations = {
  pt: completeTranslations(ptBR),
  en: completeTranslations(en),
};

export type ILocale = 'en' | 'pt';

export function translate(
  locale: ILocale,
  textKey: TranslationKeysEnum,
): string {

  return translations[locale][textKey];
}
