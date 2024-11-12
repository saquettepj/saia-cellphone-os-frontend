import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const UpdateOrderValidator = z
  .object({
    clientId: z.string().uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }).optional(),
    employeeId: z.string().uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }).optional(),
    number: z.number().min(1, { message: TranslationKeysEnum.VALIDATION_NUMBER_REQUIRED }).optional(),
    type: z.string().nonempty({ message: TranslationKeysEnum.VALIDATION_TYPE_REQUIRED }).optional(),
    status: z.string().nonempty({ message: TranslationKeysEnum.VALIDATION_STATUS_REQUIRED }).optional(),
    payDate: z.string().nonempty({ message: TranslationKeysEnum.VALIDATION_PAYDATE_REQUIRED }).optional(),
    paymentMethod: z.string().nonempty({ message: TranslationKeysEnum.VALIDATION_PAYMENT_METHOD_REQUIRED }).optional(),
    price: z.number().positive({ message: TranslationKeysEnum.VALIDATION_VALUE_POSITIVE }).optional(),
    description: z.string().nonempty({ message: TranslationKeysEnum.VALIDATION_DESCRIPTION_REQUIRED }).optional(),
  })
  .strict();

export type UpdateOrderValidatorData = z.infer<typeof UpdateOrderValidator>;
