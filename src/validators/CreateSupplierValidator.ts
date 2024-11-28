import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const CreateSupplierValidator = z
  .object({
    name: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED }),
    CNPJ: z
      .string()
      .length(14, { message: TranslationKeysEnum.VALIDATION_CNPJ_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC }),
    CEP: z
      .string()
      .length(8, { message: TranslationKeysEnum.VALIDATION_CEP_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CEP_NUMERIC }),
    email: z
      .string()
      .email({ message: TranslationKeysEnum.VALIDATION_EMAIL_INVALID })
      .optional(),
    phone: z.string().regex(/^[0-9]*$/, { message: TranslationKeysEnum.VALIDATION_PHONE_NUMERIC }).min(10, { message: TranslationKeysEnum.VALIDATION_PHONE_MIN_LENGTH }).optional()
  })
  .strict();

export type CreateSupplierValidatorData = z.infer<typeof CreateSupplierValidator>;
