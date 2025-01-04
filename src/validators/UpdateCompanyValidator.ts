import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const UpdateCompanyValidator = z.object({
  email: z
    .string()
    .email({ message: TranslationKeysEnum.VALIDATION_EMAIL_INVALID })
    .optional(),
  name: z
    .string()
    .nonempty({ message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED })
    .optional(),
}).strict();

export type UpdateCompanyValidatorData = z.infer<typeof UpdateCompanyValidator>;
