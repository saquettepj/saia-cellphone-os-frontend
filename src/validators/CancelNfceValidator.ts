import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const CancelNfceValidator = z
  .object({
    orderId: z
      .string()
      .uuid({ message: TranslationKeysEnum.VALIDATION_ORDER_REQUIRED }),
    xJust: z
      .string()
      .min(15, { message: TranslationKeysEnum.VALIDATION_JUSTIFICATION_REQUIRED }),
  })
  .strict();

export type CancelNfceValidatorData = z.infer<typeof CancelNfceValidator>;
