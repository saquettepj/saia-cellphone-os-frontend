import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { z } from "zod";


export const CreateAccountFormValidator = z
  .object({
    CNPJ: z
      .string()
      .length(14, { message: TranslationKeysEnum.VALIDATION_CNPJ_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC }),
    email: z.string().email({ message: TranslationKeysEnum.VALIDATION_EMAIL_INVALID }),
    name: z.string().nonempty({ message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED }),
    password: z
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
  .refine((data) => data.password === data.passwordConfirmation, {
    message: TranslationKeysEnum.VALIDATION_PASSWORD_CONFIRM_MATCH,
    path: ["passwordConfirmation"],
  });

export type CreateAccountFormValidatorData = z.infer<typeof CreateAccountFormValidator>;
