import { RoleEnum } from '@/i18n/enums/DataKeyEnum';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const CreateEmployeeValidator = z
  .object({
    name: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED }),
    CPF: z
      .string()
      .length(11, { message: TranslationKeysEnum.VALIDATION_CPF_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CPF_NUMERIC }),
    phone: z.string().regex(/^[0-9]*$/, { message: TranslationKeysEnum.VALIDATION_PHONE_NUMERIC }).min(10, { message: TranslationKeysEnum.VALIDATION_PHONE_MIN_LENGTH }).optional(),
    role: z.nativeEnum(RoleEnum, { message: TranslationKeysEnum.VALIDATION_ROLE_INVALID }),
  })
  .strict();

export type CreateEmployeeValidatorData = z.infer<typeof CreateEmployeeValidator>;
