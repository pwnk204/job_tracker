import { z } from "zod";

export const registerSchema = z.object({
  firstName: z
    .string()
    .min(2, { message: "First Name must be at least 2 characters long" })
    .max(50, { message: "First Name cannot exceed 50 characters" }),
  lastName: z
    .string()
    .min(2, { message: "Last Name must be at least 2 characters long" })
    .max(100, { message: "Last Name cannot exceed 100 characters" }),
  email: z.string().email({ message: "Please provide a valid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long" })
    .max(100),

  phoneNumber: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, { message: "Must be a valid phone number" })
    .optional(),

  careerGoals: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email({ message: "Please provide a valid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
});
