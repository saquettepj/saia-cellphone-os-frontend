import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { z } from "zod";


export const CreateAccountFormValidator = z
  .object({
    CNPJ: z.string()
      .length(14, { message: TranslationKeysEnum.VALIDATION_CNPJ_LENGTH })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC }),
    email: z.string().email({ message: TranslationKeysEnum.VALIDATION_EMAIL_INVALID }),
    name: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED }),
    password: z.string().min(12, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH }),
    passwordConfirmation: z.string().min(12, { message: TranslationKeysEnum.VALIDATION_PASSWORD_MIN_LENGTH }),
    country: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_COUNTRY_REQUIRED }),
    city: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_CITY_REQUIRED }),
    state: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STATE_REQUIRED }),
    neighborhood: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_NEIGHBORHOOD_REQUIRED }),
    street: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STREET_REQUIRED }),
    streetNumber: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STREET_NUMBER_REQUIRED }),
    zipCode: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_ZIP_CODE_FORMAT }),
  }).strict()
  .refine((data) => data.password === data.passwordConfirmation, {
    message: TranslationKeysEnum.VALIDATION_PASSWORD_CONFIRM_MATCH,
    path: ["passwordConfirmation"],
  });

export type CreateAccountFormValidatorData = z.infer<typeof CreateAccountFormValidator>;
