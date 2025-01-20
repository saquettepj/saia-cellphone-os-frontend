import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

export const CreateOrderItemValidator = z
  .object({
    productId: z
      .string()
      .uuid({ message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED }),
    quantity: z
      .number()
      .min(1, { message: TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM }),
    discount: z.number().optional(),
    employeeId: z
    .string()
    .uuid({ message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED }).optional(),
  })
  .strict();

export const CreateOrderItemsArrayValidator = z.array(CreateOrderItemValidator).refine(
  (items) => items.length > 0,
  {
    message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED,
    path: [],
  }
);

export type CreateOrderItemValidatorData = z.infer<typeof CreateOrderItemValidator>;
export type CreateOrderItemsArrayValidatorData = z.infer<typeof CreateOrderItemsArrayValidator>;
