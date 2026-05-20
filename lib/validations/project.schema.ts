// lib/validations/project.schema.ts
import { z } from 'zod';
import { PROJECT_STATUSES, PROJECT_PRIORITIES, CURRENCIES } from '../utils/constants';

export const projectSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title too long'),
  description: z.string().min(10, 'Provide a thorough description (10 chars min)'),
  clientId: z.string().min(1, 'Target client is required'),
  assignedTeam: z.array(z.string()).default([]),
  status: z.enum(PROJECT_STATUSES),
  priority: z.enum(PROJECT_PRIORITIES),
  budget: z.coerce.number().nonnegative('Budget must be positive or zero'),
  currency: z.enum(CURRENCIES),
  techStack: z.array(z.string()).min(1, 'Select at least one framework'),
  deadline: z.string().min(1, 'Deadline date is required'), // ISO string from calendar pickers
  startDate: z.string().optional(),
});

export const projectUpdateSchema = z.object({
  message: z.string().min(5, 'Milestone dispatch must be 5 characters or more').max(500, 'Keep text succinct'),
});

export type ProjectInput = z.infer<typeof projectSchema>;
export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>;
