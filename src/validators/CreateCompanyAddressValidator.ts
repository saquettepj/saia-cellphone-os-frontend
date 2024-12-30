
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const CreateCompanyAddressValidator = z
  .object({
    country: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_COUNTRY_REQUIRED }),
    city: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_CITY_REQUIRED }),
    state: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STATE_REQUIRED }),
    neighborhood: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_NEIGHBORHOOD_REQUIRED }),
    street: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STREET_REQUIRED }),
    streetNumber: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_STREET_NUMBER_REQUIRED }),
    zipCode: z
      .string().min(1, { message: TranslationKeysEnum.VALIDATION_ZIP_CODE_FORMAT })
  })
  .strict();

export type CreateCompanyAddressValidatorData = z.infer<typeof CreateCompanyAddressValidator>;
