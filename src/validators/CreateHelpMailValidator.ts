
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { z } from 'zod';

export const CreateHelpMailValidator = z
.object({
  text: z.string().min(1, { message: TranslationKeysEnum.VALIDATION_VALUE_REQUIRED }),
})
.strict()

export type CreateHelpMailValidatorData = z.infer<typeof CreateHelpMailValidator>;
