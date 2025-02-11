import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { isBackendDateISO } from "@/utils/formatDate";
import { AccountPayTypeEnum } from "@/i18n/enums/DataKeyEnum";

export const SuperUpdateCompanyValidator = z.object({
  CNPJ: z
    .string()
    .length(14, { message: TranslationKeysEnum.VALIDATION_CNPJ_LENGTH })
    .regex(/^[0-9]+$/, { message: TranslationKeysEnum.VALIDATION_CNPJ_NUMERIC })
    .optional(),

  email: z
    .string()
    .email({ message: TranslationKeysEnum.VALIDATION_EMAIL_INVALID })
    .optional(),

  name: z
    .string()
    .nonempty({ message: TranslationKeysEnum.VALIDATION_NAME_REQUIRED })
    .optional(),

  emailChecked: z.boolean().optional(),
  payType: z.nativeEnum(AccountPayTypeEnum, {
    message: TranslationKeysEnum.VALIDATION_STATUS_REQUIRED,
  }).optional(),
  withNfe: z.boolean().optional(),
  payDate: z.string().refine(isBackendDateISO, { message: TranslationKeysEnum.VALIDATION_VALID_DATE }).optional(),
}).strict();

export type SuperUpdateCompanyValidatorData = z.infer<typeof SuperUpdateCompanyValidator>;
