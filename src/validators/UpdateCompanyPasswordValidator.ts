import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const UpdateCompanyPasswordValidator = z.object({
  currentPassword: z
  .string()
  .min(8, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH })
  .regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#%])/, {
    message: TranslationKeysEnum.VALIDATION_PASSWORD_COMPLEXITY,
  }),
  newPassword: z
  .string()
  .min(8, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH })
  .regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#%])/, {
    message: TranslationKeysEnum.VALIDATION_PASSWORD_COMPLEXITY,
  }),
  passwordConfirmation: z
  .string()
  .min(8, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH })
  .regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#%])/, {
    message: TranslationKeysEnum.VALIDATION_PASSWORD_COMPLEXITY,
  }),
  }).strict()
  .refine((data) => data.newPassword === data.passwordConfirmation, {
  message: TranslationKeysEnum.VALIDATION_PASSWORD_CONFIRM_MATCH,
  path: ["passwordConfirmation"],
});

export type UpdateCompanyPasswordValidatorData = z.infer<typeof UpdateCompanyPasswordValidator>;
