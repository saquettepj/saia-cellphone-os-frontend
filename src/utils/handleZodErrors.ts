import { ZodError } from 'zod'
import { parseZodErrors } from '@/utils/parseZodErrors'
import { ILocale } from '@/i18n/translate'

type SetErrorsFunction<T> = React.Dispatch<React.SetStateAction<{ [key in keyof T]?: string }>>

export function handleZodErrors<T>(locale: ILocale, err: unknown, setErrors: SetErrorsFunction<T>): void {
  if (err instanceof ZodError) {
    const fieldErrors = parseZodErrors(locale, err)
    setErrors(fieldErrors)
  }
}

type ErrorState<T> = { [key in keyof T]?: string | undefined };

export function setFieldError<T>(
  field: keyof T,
  value: string | undefined,
  setErrors: React.Dispatch<React.SetStateAction<ErrorState<T>>>
): void {
  setErrors((prevErrors) => ({
    ...prevErrors,
    [field]: value,
  }));
}
