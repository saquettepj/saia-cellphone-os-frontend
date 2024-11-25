
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const UpdateClientAddressValidator = z
  .object({
    country: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_COUNTRY_REQUIRED }).optional(),
    city: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_CITY_REQUIRED }).optional(),
    state: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STATE_REQUIRED }).optional(),
    neighborhood: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_NEIGHBORHOOD_REQUIRED }).optional(),
    street: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STREET_REQUIRED }).optional(),
    streetNumber: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STREET_NUMBER_REQUIRED }).optional(),
    zipCode: z
      .string().min(1, { message: TranslationKeysEnum.VALIDATION_ZIP_CODE_FORMAT })
      .optional(),
  })
  .strict();

export type UpdateClientAddressValidatorData = z.infer<typeof UpdateClientAddressValidator>;
