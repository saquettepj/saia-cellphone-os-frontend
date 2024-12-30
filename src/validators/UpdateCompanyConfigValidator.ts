
import { z } from 'zod';

export const UpdateCompanyConfigValidator = z
  .object({
    hasCost: z.boolean(),
    textMessage: z.string(),
  })
  .strict();

export type UpdateCompanyConfigValidatorData = z.infer<typeof UpdateCompanyConfigValidator>;
