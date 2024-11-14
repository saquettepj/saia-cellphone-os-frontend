import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { z } from 'zod'

export const UpdateAccessTokenValidator = z
  .object({
    companyId: z
      .string()
      .uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }),
  })
  .strict()

export type UpdateAccessTokenValidatorData = z.infer<typeof UpdateAccessTokenValidator>
