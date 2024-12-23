import { en } from "./languages/en";
import { ptBR } from "./languages/pt-br";
import { ILocale } from "./translate";

const translations = {
  en,
  pt: ptBR,
};


export function optionalTranslate(locale: ILocale, key: string): string {
  const dictionary: { [key: string]: string } = translations[locale];

  if (key === null) {
    return ''
  }
  
  return dictionary[key] || key;
}
