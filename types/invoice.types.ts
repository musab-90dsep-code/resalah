// types/invoice.types.ts

import { InvoiceStatus, Currency } from '@/lib/utils/constants';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string; // User ID
  clientName?: string; // Cache client displayName
  projectId: string | null; // Optional associated Project ID
  projectTitle?: string; // Optional associated Project title
  status: InvoiceStatus;
  items: InvoiceItem[];
  subtotal: number;
  taxRate: number; // e.g. 0.15 for 15%
  taxAmount: number;
  discount: number;
  total: number;
  currency: Currency;
  dueDate: any;
  paidAt: any | null;
  notes: string | null;
  pdfUrl: string | null;
  createdAt: any;
  updatedAt: any;
}

export interface MonthlyAnalytics {
  id: string; // "monthly_2024_01"
  period: string; // "2024-01"
  revenue: number;
  newClients: number;
  projectsCompleted: number;
  projectsActive: number;
  invoicesSent: number;
  invoicesPaid: number;
  createdAt: any;
}
