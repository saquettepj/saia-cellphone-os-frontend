
import { z } from 'zod';

export const EmailConfirmationValidator = z
.object({
  emailConfirmationCode: z.number().min(1).max(99999999),
})
.strict()

export type EmailConfirmationValidatorData = z.infer<typeof EmailConfirmationValidator>;
