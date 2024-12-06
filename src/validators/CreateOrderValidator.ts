import { z } from "zod";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { OrderStatusEnum, OrderTypeEnum, PaymentMethodEnum, PaymentStatusEnum } from "@/i18n/enums/DataKeyEnum";

export const CreateOrderValidator = z
  .object({
    IMEI: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED }).optional(),
    clientId: z.string().uuid({ message: TranslationKeysEnum.VALIDATION_CLIENT_ID_INVALID }),
    employeeId: z.string().uuid({ message: TranslationKeysEnum.VALIDATION_UUID_INVALID }),
    type: z.nativeEnum(OrderTypeEnum, {
      message: TranslationKeysEnum.VALIDATION_TYPE_REQUIRED,
    }),
    status: z.nativeEnum(OrderStatusEnum, {
      message: TranslationKeysEnum.VALIDATION_STATUS_REQUIRED,
    }),
    payDate: z
      .string()
      .min(1 , { message: TranslationKeysEnum.VALIDATION_PAYDATE_REQUIRED })
      .optional(),
    paymentMethod: z.nativeEnum(PaymentMethodEnum, {
      message: TranslationKeysEnum.VALIDATION_PAYMENT_METHOD_REQUIRED,
    }),
    paymentStatus: z.nativeEnum(PaymentStatusEnum, {
      message: TranslationKeysEnum.VALIDATION_STATUS_REQUIRED,
    }),
    firstDueDate: z
      .string()
      .min(1, { message: TranslationKeysEnum.VALIDATION_FIRST_DUE_DATE_REQUIRED })
      .optional(),
    dueDate: z.number().min(1, { message: TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM }).optional(),
    numberOfInstallments: z.number().min(1, { message: TranslationKeysEnum.VALIDATION_QUANTITY_MINIMUM }).optional(),
    interest: z.number().min(0, { message: TranslationKeysEnum.VALIDATION_VALUE_POSITIVE }).optional(),
    price: z.number({
      required_error: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED,
    }),
    description: z.string().default(""),
  })
  .strict()
  .refine(
    (data) =>
      data.paymentMethod !== PaymentMethodEnum.INSTALLMENTS ||
      (data.firstDueDate &&
        data.dueDate &&
        data.numberOfInstallments &&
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
        !data.interest),
    {
      message: TranslationKeysEnum.VALIDATION_FIELDS_UNDEFINED_NON_INSTALLMENTS,
      path: ["paymentMethod"],
    }
  );

export type CreateOrderValidatorData = z.infer<typeof CreateOrderValidator>;
