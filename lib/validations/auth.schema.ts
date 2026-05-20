// lib/validations/auth.schema.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().default(false),
});

export const signUpSchema = z.object({
  displayName: z.string().min(2, 'Name must contain at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().max(20, 'Format must be correct').optional().or(z.literal('')),
  company: z.string().max(100, 'Company field too long').optional().or(z.literal('')),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
