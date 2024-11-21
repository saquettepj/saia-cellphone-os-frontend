import { OrderStatusEnum, OrderTypeEnum, PaymentMethodEnum } from '@/i18n/enums/DataKeyEnum';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const UpdateOrderValidator = z
  .object({
    clientId: z.string().uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }).optional(),
    employeeId: z.string().uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }).optional(),
    type: z.nativeEnum(OrderTypeEnum, { message: TranslationKeysEnum.VALIDATION_TYPE_REQUIRED }).optional(),
    status: z.nativeEnum(OrderStatusEnum, { message: TranslationKeysEnum.VALIDATION_STATUS_REQUIRED }).optional(),
    payDate: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_PAYDATE_REQUIRED }).optional(),
    paymentMethod: z.nativeEnum(PaymentMethodEnum, { message: TranslationKeysEnum.VALIDATION_PAYMENT_METHOD_REQUIRED }).optional(),
    price: z.number().positive({ message: TranslationKeysEnum.VALIDATION_VALUE_POSITIVE }).optional(),
    description: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_DESCRIPTION_REQUIRED }).optional(),
  })
  .strict();

export type UpdateOrderValidatorData = z.infer<typeof UpdateOrderValidator>;
