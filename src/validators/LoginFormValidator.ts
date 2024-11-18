import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { z } from "zod";

export const LoginFormValidator = z.object({
  CNPJ: z
    .string()
    .length(14, { message: TranslationKeysEnum.VALIDATION_CNPJ_LENGTH })
    .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC }),
  password: z
    .string()
    .min(8, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH })
    .regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#%])/, {
      message: TranslationKeysEnum.VALIDATION_PASSWORD_COMPLEXITY,
    }),
}).strict();

export type LoginFormValidatorData = z.infer<typeof LoginFormValidator>;
