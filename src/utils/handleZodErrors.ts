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
