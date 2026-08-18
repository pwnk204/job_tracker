import { z } from 'zod';

export const createJobListingSchema = z.object({
  companyId: z.number().int().positive("Valid Company ID is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  location: z.string().optional(),
  workType: z.enum(['Remote', 'Hybrid', 'On-site']).optional(),
  employmentType: z.enum(['Full-time', 'Part-time', 'Internship']).optional(),
  salary: z.string().optional(),
  jobUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  source: z.string().optional(),
  description: z.string().optional(),
  requirements: z.string().optional(),
  postedAt: z.string().datetime().optional().or(z.literal('')),
  closingDate: z.string().datetime().optional().or(z.literal(''))
});

export const updateJobListingSchema = createJobListingSchema.partial();