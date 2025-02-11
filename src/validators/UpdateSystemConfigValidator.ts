
import { z } from 'zod';

export const UpdateSystemConfigValidator = z
.object({
  terms: z.string(),
  subscriptionAgreement: z.string(),
  password: z.string(),
})
.strict()

export type UpdateSystemConfigValidatorData = z.infer<typeof UpdateSystemConfigValidator>;
