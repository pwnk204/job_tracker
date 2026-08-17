import { z } from "zod";

export const createApplicationSchema = z.object({
  companyName: z.string().min(1, { message: "Company name is required" }),

  jobTitle: z.string().min(1, { message: "Job title is required" }),

  location: z.string().optional().or(z.literal("")),

  expectedSalary: z.string().optional().or(z.literal("")),

  status: z
    .enum(["Saved", "Applied", "Interviewing", "Offered", "Rejected"], {
      errorMap: () => ({ message: "Invalid status provided" }),
    })
    .optional(),

  appliedDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Must be a valid date string",
    })
    .optional()
    .or(z.literal("")),

  followUpDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Must be a valid date string",
    })
    .optional()
    .or(z.literal("")),

  jobUrl: z
    .string()
    .url({ message: "Must be a valid JOB URL" })
    .optional()
    .or(z.literal("")),

  resumeUrl: z.string().optional().or(z.literal("")),

  coverLetterUrl: z.string().optional().or(z.literal("")),
});

// .partial() makes all fields optional for put req
export const updateApplicationSchema = createApplicationSchema.partial();
