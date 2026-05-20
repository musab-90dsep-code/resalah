// lib/utils/constants.ts

export type ProjectStatus = 'discovery' | 'design' | 'development' | 'testing' | 'deployed' | 'on_hold';
export type ProjectPriority = 'low' | 'medium' | 'high' | 'critical';
export type Currency = 'USD' | 'SAR' | 'AED';
export type FileCategory = 'design' | 'document' | 'code' | 'asset' | 'invoice' | 'other';
export type InvoiceStatus = 'draft' | 'sent' | 'viewed' | 'paid' | 'overdue' | 'cancelled';

export const PROJECT_STATUSES = ['discovery', 'design', 'development', 'testing', 'deployed', 'on_hold'] as const;
export const PROJECT_PRIORITIES = ['low', 'medium', 'high', 'critical'] as const;
export const CURRENCIES = ['USD', 'SAR', 'AED'] as const;
export const FILE_CATEGORIES = ['design', 'document', 'code', 'asset', 'invoice', 'other'] as const;
export const INVOICE_STATUSES = ['draft', 'sent', 'viewed', 'paid', 'overdue', 'cancelled'] as const;

export const logoImage = '';
