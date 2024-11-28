import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { ProductTypeEnum, ProductConditionEnum } from "@/i18n/enums/DataKeyEnum";

export const UpdateProductValidator = z
  .object({
    condition: z
      .nativeEnum(ProductConditionEnum, {
        message: TranslationKeysEnum.VALIDATION_PRODUCT_CONDITION_INVALID,
      })
      .optional(),
    description: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_DESCRIPTION_REQUIRED })
      .max(200, { message: TranslationKeysEnum.VALIDATION_DESCRIPTION_MAX_LENGTH })
      .optional(),
    price: z
      .number()
      .min(0, { message: TranslationKeysEnum.VALIDATION_PRICE_MINIMUM })
      .optional(),
    cost: z
      .number()
      .min(0, { message: TranslationKeysEnum.VALIDATION_COST_MINIMUM })
      .optional(),
    quantity: z
      .number()
      .min(1, { message: TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM })
      .optional(),
    localization: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_LOCALIZATION_REQUIRED })
      .optional(),
    supplierId: z
      .string()
      .uuid({ message: TranslationKeysEnum.VALIDATION_SUPPLIER_ID_UUID })
      .optional(),
  })
  .strict();

export type UpdateProductValidatorData = z.infer<typeof UpdateProductValidator>;
