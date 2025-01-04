import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const UpdateForgotCompanyPasswordValidator = z.object({
  CNPJ: z
  .string()
  .length(14, { message: TranslationKeysEnum.VALIDATION_CNPJ_LENGTH })
  .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC }),
  email: z.string().email({ message: TranslationKeysEnum.VALIDATION_EMAIL_INVALID }),
});

export type UpdateForgotCompanyPasswordValidatorData = z.infer<typeof UpdateForgotCompanyPasswordValidator>;
