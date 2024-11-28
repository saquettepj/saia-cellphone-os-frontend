import { z } from 'zod';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';

export const UpdateSupplierValidator = z
  .object({
    name: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED })
      .optional(),
    CNPJ: z
      .string()
      .length(14, { message: TranslationKeysEnum.VALIDATION_CNPJ_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC })
      .optional(),
    CEP: z
      .string()
      .length(8, { message: TranslationKeysEnum.VALIDATION_CEP_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CEP_NUMERIC })
      .optional(),
    email: z
      .string()
      .email({ message: TranslationKeysEnum.VALIDATION_EMAIL_INVALID })
      .optional(),
      phone: z.string().regex(/^[0-9]*$/, { message: TranslationKeysEnum.VALIDATION_PHONE_NUMERIC }).min(10, { message: TranslationKeysEnum.VALIDATION_PHONE_MIN_LENGTH }).optional(),
  })
  .strict();

export type UpdateSupplierValidatorData = z.infer<typeof UpdateSupplierValidator>;
