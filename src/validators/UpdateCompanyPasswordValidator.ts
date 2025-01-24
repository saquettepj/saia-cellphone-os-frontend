import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const UpdateCompanyPasswordValidator = z.object({
  CNPJ: z.string()
  .length(14, { message: TranslationKeysEnum.VALIDATION_CNPJ_LENGTH })
  .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC }),
  currentPassword: z
  .string()
  .min(12, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH }),
  newPassword: z
  .string()
  .min(12, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH }),
  passwordConfirmation: z
  .string()
  .min(12, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH }),
  }).strict()
  .refine((data) => data.newPassword === data.passwordConfirmation, {
  message: TranslationKeysEnum.VALIDATION_PASSWORD_CONFIRM_MATCH,
  path: ["passwordConfirmation"],
});

export type UpdateCompanyPasswordValidatorData = z.infer<typeof UpdateCompanyPasswordValidator>;
