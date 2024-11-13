import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const UpdateOrderItemValidator = z
  .object({
    quantity: z.number().min(1, { message: TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM }).optional(),
  })
  .strict();

export type UpdateOrderItemValidatorData = z.infer<typeof UpdateOrderItemValidator>;
