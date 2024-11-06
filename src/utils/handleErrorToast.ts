import { toast } from 'react-toastify'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import axios, { AxiosError } from 'axios'
import { ZodError } from 'zod'

interface ErrorResponseData {
  message: string
}

function isAxiosError(error: unknown): error is AxiosError<ErrorResponseData> {
  return axios.isAxiosError(error)
}

export function handleErrorToast(err: unknown, locale: 'pt' | 'en' = 'pt'): void {
  if (err instanceof ZodError) {
    return
  } else if (isAxiosError(err) && err.response?.data?.message) {
    console.log(`🔴 ${err} 🔴`)
    toast.error(`(${err.response.status}) - ${err.response.data.message}`)
  } else {
    toast.error(translate(TranslationKeysEnum.ERROR_UNKNOWN, locale))
  }
}
