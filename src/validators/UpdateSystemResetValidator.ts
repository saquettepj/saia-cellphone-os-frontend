
import { z } from 'zod';

export const UpdateSystemResetValidator = z
.object({
  password: z.string(),
})
.strict()

export type UpdateSystemResetValidatorData = z.infer<typeof UpdateSystemResetValidator>;
