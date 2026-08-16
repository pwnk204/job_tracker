import { z } from 'zod';

export const updateProfileSchema = z.object({
  firstName: z
    .string()
    .min(2, { message: "First Name must be at least 2 characters long" })
    .max(50, { message: "First Name cannot exceed 50 characters" })
    .optional(),
  lastName: z
    .string()
    .min(2, { message: "Last Name must be at least 2 characters long" })
    .max(100, { message: "Last Name cannot exceed 100 characters" })
    .optional(),
  
  phoneNumber: z.string()
    .regex(/^\+?[1-9]\d{1,14}$/, { message: 'Must be a valid phone number' })
    .optional(),
    
  careerGoals: z.string().optional(),
});