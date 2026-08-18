import { z } from 'zod';

export const createCompanySchema = z.object({
  name: z.string().min(1, "Company name is required"),
  website: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  linkedInUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  industry: z.string().optional(),
  size: z.string().optional(),
  notes: z.string().optional()
});

export const updateCompanySchema = createCompanySchema.partial();