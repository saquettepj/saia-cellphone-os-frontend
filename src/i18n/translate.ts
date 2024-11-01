import { LoginPageTextsENUM } from "../i18n/enums/LoginPageTextsENUM";
import { en } from "../i18n/languages/en/LoginPageTexts";
import { ptBR } from "../i18n/languages/pt-br/LoginPageTexts";


const translations = {
  pt: ptBR,
  en: en
}

export function translate(textKey: 
  LoginPageTextsENUM, 
  
  locale: 'en' | 'pt' = 'pt'): string {
  return translations[locale][textKey] || textKey
}