
import { z } from 'zod';

export const UpdateCompanyTermsValidator = z
  .object({
    companyTerms: z.string().optional(),
  })
  .strict();

export type UpdateCompanyTermsValidatorData = z.infer<typeof UpdateCompanyTermsValidator>;
