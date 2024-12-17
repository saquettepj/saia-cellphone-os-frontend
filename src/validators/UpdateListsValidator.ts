import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const UpdateListsValidator = z
  .object({
    name: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED }),
    input: z
      .array(z.string())
      .min(1, { message: TranslationKeysEnum.VALIDATION_ALL_FIELDS_REQUIRED }),
    pin: z
      .boolean()
      .optional(),
  })
  .strict();

export const UpdateListArrayValidator = z
  .array(UpdateListsValidator).optional();

export type UpdateListsValidatorData = z.infer<typeof UpdateListsValidator>;
export type CheckListArrayValidatorData = z.infer<typeof UpdateListArrayValidator>;
