// lib/validations/invoice.schema.ts
import { z } from 'zod';
import { INVOICE_STATUSES, CURRENCIES } from '../utils/constants';

export const invoiceItemSchema = z.object({
  description: z.string().min(2, 'Detail is required'),
  quantity: z.coerce.number().int().gt(0, 'Must be positive'),
  unitPrice: z.coerce.number().nonnegative('Must be positive or zero'),
});

export const invoiceSchema = z.object({
  invoiceNumber: z.string().min(5, 'Invoice reference should match standard INV-YYYY-XXX'),
  clientId: z.string().min(1, 'Target partner is required'),
  projectId: z.string().nullable().optional(),
  status: z.enum(INVOICE_STATUSES),
  items: z.array(invoiceItemSchema).min(1, 'Add at least 1 invoice item'),
  taxRate: z.coerce.number().min(0).max(1, 'Tax percentage must be between 0 and 1 (e.g. 0.15 for 15%)'),
  discount: z.coerce.number().nonnegative().default(0),
  currency: z.enum(CURRENCIES),
  dueDate: z.string().min(1, 'Must choose a deadline'),
  notes: z.string().max(500, 'Keep notes within limits').nullable().optional(),
});

export type InvoiceInput = z.infer<typeof invoiceSchema>;
export type InvoiceItemInput = z.infer<typeof invoiceItemSchema>;
