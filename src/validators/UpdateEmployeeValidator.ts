import { RoleEnum } from '@/i18n/enums/DataKeyEnum';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const UpdateEmployeeValidator = z
  .object({
    name: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED }).optional(),
    CPF: z
      .string()
      .length(11, { message: TranslationKeysEnum.VALIDATION_CPF_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CPF_NUMERIC }).optional(),
    phone: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_PHONE_REQUIRED }).optional(),
    role: z.nativeEnum(RoleEnum, { message: TranslationKeysEnum.VALIDATION_ROLE_REQUIRED }).optional(),
  })
  .strict();

export type UpdateEmployeeValidatorData = z.infer<typeof UpdateEmployeeValidator>;
