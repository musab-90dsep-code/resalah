// lib/utils/logger.ts

export const logger = {
  info: (tag: string, message: string, ...extra: any[]) => {
    console.log(`[INFO] [${tag.toUpperCase()}]: ${message}`, ...extra);
  },
  error: (tag: string, message: string, ...extra: any[]) => {
    console.error(`[ERROR] [${tag.toUpperCase()}]: ${message}`, ...extra);
  },
  warn: (tag: string, message: string, ...extra: any[]) => {
    console.warn(`[WARN] [${tag.toUpperCase()}]: ${message}`, ...extra);
  }
};

export default logger;
