// lib/utils/formatters.ts

/**
 * Formats a numeric value into a localized currency string.
 * Supports USD, SAR, and AED as per the platform requirements.
 */
export function formatCurrency(amount: number, currency: 'USD' | 'SAR' | 'AED' = 'USD'): string {
  const localeMap = {
    USD: 'en-US',
    SAR: 'en-SA',
    AED: 'en-AE',
  };

  try {
    return new Intl.NumberFormat(localeMap[currency] || 'en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (error) {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

/**
 * Formats a Firebase Timestamp or regular Date or ISO string into a human-readable date.
 * E.g., "May 19, 2026"
 */
interface FirestoreTimestamp {
  seconds: number;
  nanoseconds: number;
}

export function formatDate(date: Date | string | FirestoreTimestamp | null | undefined): string {
  if (!date) return 'N/A';

  let d: Date;

  if (date instanceof Date) {
    d = date;
  } else if (typeof date === 'string') {
    d = new Date(date);
  } else if (typeof date === 'object' && 'seconds' in date) {
    d = new Date(date.seconds * 1000);
  } else {
    return 'N/A';
  }

  if (isNaN(d.getTime())) {
    return 'N/A';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(d);
}

/**
 * Formats a file size in bytes into a human-readable string (KB, MB, GB).
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Formats a percentage value (0 to 100) into a clean string.
 */
export function formatPercentage(value: number): string {
  return `${Math.min(100, Math.max(0, Math.round(value)))}%`;
}
