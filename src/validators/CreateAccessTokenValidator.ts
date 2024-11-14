import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { z } from 'zod'

export const CreateAccessTokenValidator = z
  .object({
    companyId: z
      .string()
      .uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }).nullable().optional(),
  })
  .strict()

export type CreateAccessTokenValidatorData = z.infer<typeof CreateAccessTokenValidator>
