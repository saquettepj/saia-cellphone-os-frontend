
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const CreateClientValidator = z
  .object({
    name: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED }),
    CPF: z
      .string()
      .length(11, { message: TranslationKeysEnum.VALIDATION_CPF_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CPF_NUMERIC }),
    email: z.string().email({ message: TranslationKeysEnum.VALIDATION_EMAIL_INVALID }).optional(),
    phone: z.string().regex(/^[0-9]*$/, { message: TranslationKeysEnum.VALIDATION_PHONE_NUMERIC }).min(10, { message: TranslationKeysEnum.VALIDATION_PHONE_MIN_LENGTH }).optional(),
  })
  .strict();

export type CreateClientValidatorData = z.infer<typeof CreateClientValidator>;
