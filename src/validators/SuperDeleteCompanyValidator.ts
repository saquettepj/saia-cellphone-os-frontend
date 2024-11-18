import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const SuperDeleteCompanyValidator = z.object({
  password: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED }),
}).strict()

export type SuperDeleteCompanyValidatorData = z.infer<typeof SuperDeleteCompanyValidator>;
