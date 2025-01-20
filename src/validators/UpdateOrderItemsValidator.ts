import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const UpdateOrderItemValidator = z
  .object({
    id: z
      .string()
      .uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }).optional(),
    productId: z
      .string()
      .uuid({ message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED}).optional(),
    registeredProductPrice: z.number().optional(),
    quantity: z
      .number()
      .min(1, { message: TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM }).optional(),
    discount: z.number().optional(),
    employeeId: z
    .string()
    .uuid({ message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED}).optional(),
  })
  .strict();

export const UpdateOrderItemsArrayValidator = z.array(UpdateOrderItemValidator).refine(
  (items) => items.length > 0,
  {
    message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED,
    path: [],
  }
);

export type UpdateOrderItemValidatorData = z.infer<typeof UpdateOrderItemValidator>;
export type UpdateOrderItemsArrayValidatorData = z.infer<typeof UpdateOrderItemsArrayValidator>;
