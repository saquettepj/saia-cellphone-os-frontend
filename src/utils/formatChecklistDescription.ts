import { ILocale, translate } from "@/i18n/translate";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const formatChecklistDescription = (
  locale: ILocale,
  responses: Record<string, boolean>, 
): string => {
  const checklistItems = Object.entries(responses)
    .filter(([, checked]) => checked)
    .map(([input]) => `- ${input} (${translate(locale, TranslationKeysEnum.YES)})`);

  if (checklistItems.length === 0) {
    return "";
  }


  return `\n\n${translate(locale, TranslationKeysEnum.CHECKLIST).toUpperCase()}:\n\n${checklistItems.join("\n")}`;
};
