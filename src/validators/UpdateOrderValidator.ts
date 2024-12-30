import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { OrderStatusEnum, OrderTypeEnum, PaymentMethodEnum, PaymentStatusEnum } from "@/i18n/enums/DataKeyEnum";
import { isBackendDateISO } from "@/utils/formatDate";

export const UpdateOrderValidator = z
  .object({
    IMEI: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED }).optional(),
    clientId: z.string().uuid({ message: TranslationKeysEnum.VALIDATION_CLIENT_ID_INVALID }).optional(),
    employeeId: z.string().uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }).optional(),
    type: z.nativeEnum(OrderTypeEnum, {
      message: TranslationKeysEnum.VALIDATION_TYPE_REQUIRED,
    }).optional(),
    status: z.nativeEnum(OrderStatusEnum, {
      message: TranslationKeysEnum.VALIDATION_STATUS_REQUIRED,
    }).optional(),
    payDate: z.string().refine(isBackendDateISO, { message: TranslationKeysEnum.VALIDATION_VALID_DATE }).optional(),
    paymentMethod: z.nativeEnum(PaymentMethodEnum, {
      message: TranslationKeysEnum.VALIDATION_PAYMENT_METHOD_REQUIRED,
    }).optional(),
    paymentStatus: z.nativeEnum(PaymentStatusEnum, {
      message: TranslationKeysEnum.VALIDATION_STATUS_REQUIRED,
    }).optional(),
    firstDueDate: z.string().refine(isBackendDateISO, { message: TranslationKeysEnum.VALIDATION_VALID_DATE }).optional(),
    dueDate: z.number().min(1, { message: TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM }).max(28, {message: TranslationKeysEnum.VALIDATION_QUANTITY_MAXIMUM}).optional(),
    numberOfInstallments: z.number().min(1, { message: TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM }).optional(),
    interest: z.number().min(0, { message: TranslationKeysEnum.VALIDATION_VALUE_POSITIVE }).optional(),
    amountPaid: z.number({ message: TranslationKeysEnum.VALIDATION_NUMBER_REQUIRED}).optional(),
    description: z.string().optional(),
  })
  .strict()
  .refine(
    (data) =>
      data.paymentMethod !== PaymentMethodEnum.INSTALLMENTS ||
      (data.firstDueDate &&
        data.dueDate &&
        data.numberOfInstallments &&
        data.amountPaid &&
        data.interest !== undefined),
    {
      message: TranslationKeysEnum.VALIDATION_FIELDS_REQUIRED_INSTALLMENTS,
      path: ["paymentMethod"],
    }
  )
  .refine(
    (data) =>
      data.paymentMethod === PaymentMethodEnum.INSTALLMENTS ||
      (!data.firstDueDate &&
        !data.dueDate &&
        !data.numberOfInstallments &&
        !data.amountPaid &&
        !data.interest),
    {
      message: TranslationKeysEnum.VALIDATION_FIELDS_UNDEFINED_NON_INSTALLMENTS,
      path: ["paymentMethod"],
    }
  );

export type UpdateOrderValidatorData = z.infer<typeof UpdateOrderValidator>;
