import { en } from "./languages/en";
import { ptBR } from "./languages/pt-br";

const translations = {
  en,
  pt: ptBR,
};

export type ILocale = "en" | "pt";

export function translate(
  locale: ILocale,
  key: string
): string {
  const dictionary: { [key: string]: string } = translations[locale];
  return dictionary[key] || "TRANSLATION ERROR";
}
