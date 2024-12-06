import { ZodError } from "zod";
import { parseZodErrorsOnArray } from "./parseZodErrorsOnArrays";
import { ILocale } from "@/i18n/translate";

type SetErrorsFunction<T> = React.Dispatch<
  React.SetStateAction<{ [key in keyof T]?: string }[]>
>;

export function handleZodErrorsOnArray<T>(
  locale: ILocale,
  err: unknown,
  setErrors: SetErrorsFunction<T>
): void {
  if (err instanceof ZodError) {
    const fieldErrors = parseZodErrorsOnArray(locale, err);

    const arrayErrors: Array<{ [key in keyof T]?: string }> = [];

    Object.keys(fieldErrors).forEach((path) => {
      const [index, ...rest] = path.split(".");
      const parsedIndex = parseInt(index, 10);

      if (!isNaN(parsedIndex)) {
        if (!arrayErrors[parsedIndex]) {
          arrayErrors[parsedIndex] = {};
        }

        const fieldKey = rest.join(".") as keyof T;
        arrayErrors[parsedIndex][fieldKey] = fieldErrors[path];
      }
    });

    setErrors(arrayErrors);
  }
}
