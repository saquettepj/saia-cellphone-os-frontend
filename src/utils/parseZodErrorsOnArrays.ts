import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { ILocale, translate } from "@/i18n/translate";
import { ZodError } from "zod";

export function parseZodErrorsOnArray<T>(
  locale: ILocale,
  error: ZodError<T>
): { [key: string]: string } {
  const fieldErrors: { [key: string]: string } = {};

  error.errors.forEach((err) => {
    const path = err.path.join(".");
    const key = err.message as TranslationKeysEnum;
    fieldErrors[path] = translate(locale, key);
  });

  return fieldErrors;
}
