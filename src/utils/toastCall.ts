import { toast } from 'react-toastify'
import { translate } from '@/i18n/translate'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'

interface ApiOptions extends RequestInit {
  body?: string
}

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
}

export async function apiCallWithToast<T>(
  url: string,
  options: ApiOptions = {},
  successMessageKey: TranslationKeysEnum = TranslationKeysEnum.SUCCESS_OPERATION_COMPLETED,
  locale: 'pt' | 'en' = 'pt'
): Promise<T> {
  try {
    const response = await fetch(url, options)
    const data: ApiResponse<T> = await response.json()

    if (!response.ok) {
      toast.error(data.message || translate(TranslationKeysEnum.ERROR_UNKNOWN, locale))
      throw new Error(data.message || translate(TranslationKeysEnum.ERROR_UNKNOWN, locale))
    }

    toast.success(translate(successMessageKey, locale))

    return data.data as T
  } catch (error) {
    toast.error(translate(TranslationKeysEnum.ERROR_API_CALL, locale))
    console.error(translate(TranslationKeysEnum.ERROR_API_CALL, locale), error)
    throw error
  }
}
