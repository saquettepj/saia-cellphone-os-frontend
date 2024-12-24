import { z } from 'zod';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { ServiceStatusEnum } from '@/i18n/enums/DataKeyEnum';

export const UpdateServiceValidator = z
  .object({
    orderItemId: z
    .string()
    .uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }),
    status: z
      .nativeEnum(ServiceStatusEnum, { message: TranslationKeysEnum.VALIDATION_STATUS_REQUIRED })
      .optional(),
    report: z
      .string()
      .max(1000, { message: TranslationKeysEnum.VALIDATION_DESCRIPTION_MAX_LENGTH })
      .optional(),
  })
  .strict();

export type UpdateServiceValidatorData = z.infer<typeof UpdateServiceValidator>;
