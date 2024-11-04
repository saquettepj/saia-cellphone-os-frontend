// parseZodErrors.ts
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { translate } from "@/i18n/translate";
import { ZodError } from "zod";

export function parseZodErrors<T>(
  error: ZodError<T>,
  locale: "en" | "pt" = "pt"
): { [key in keyof T]?: string } {
  const fieldErrors: { [key in keyof T]?: string } = {};

  error.errors.forEach((err) => {
    if (err.path.length > 0 && err.path[0]) {
      const key = err.message as TranslationKeysEnum;
      fieldErrors[err.path[0] as keyof T] = translate(key, locale);
    }
  });

  return fieldErrors;
}
