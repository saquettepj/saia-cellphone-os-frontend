import { ZodError } from 'zod'
import { parseZodErrors } from '@/utils/parseZodErrors'

type SetErrorsFunction<T> = React.Dispatch<React.SetStateAction<{ [key in keyof T]?: string }>>

export function handleZodErrors<T>(err: unknown, setErrors: SetErrorsFunction<T>): void {
  if (err instanceof ZodError) {
    const fieldErrors = parseZodErrors(err)
    setErrors(fieldErrors)
  }
}
