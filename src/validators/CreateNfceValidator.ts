import { z } from 'zod';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';

export const CreateNfceValidator = z
  .object({
    orderId: z
      .string()
      .uuid({ message: TranslationKeysEnum.VALIDATION_ORDER_REQUIRED }),
    cEANDisabled: z
      .boolean()
      .default(false)
      .optional()
  })
  .strict();

export type CreateNfceValidatorData = z.infer<typeof CreateNfceValidator>;
