import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const UpdateNfeDataValidator = z
  .object({
    file: z
      .custom<File>((file) => file instanceof File, {
        message: TranslationKeysEnum.VALIDATION_CERTIFICATE_FILE_REQUIRED,
      }),
    certificatePassword: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_CERTIFICATE_PASSWORD_REQUIRED }),
    idCSC: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_ID_CSC_REQUIRED })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_ONLY_NUMBERS }),
    CSC: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_CSC_REQUIRED }),
    IE: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_IE_REQUIRED })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_ONLY_NUMBERS }),
    IM: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_IM_REQUIRED })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_ONLY_NUMBERS }),
    lastNNF: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_LAST_NNF_REQUIRED })
      .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_ONLY_NUMBERS }),
  })
  .strict();

export type UpdateNfeDataValidatorData = z.infer<typeof UpdateNfeDataValidator>;
