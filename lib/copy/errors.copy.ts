// lib/copy/errors.copy.ts

export const ERRORS_COPY = {
  TITLE: 'System Interruption',
  SUBTITLE: 'We apologize. The platform has run into an unexpected state.',
  ACTION_RELOAD: 'Force Reload Platform',
  ACTION_HOME: 'Return to Landing',
  NOT_FOUND_TITLE: 'Resource Out of Reach (404)',
  NOT_FOUND_SUBTITLE: "The requested route or document has either expired, been relocated, or doesn't exist in our systems.",
  TIMEOUT: 'Systems latency detected. Retrying gateway connection...',
  AUTH_REQUIRED: 'Authentication token required to view this dashboard session.',
  INSUFFICIENT_ROLES: 'Your credential level does not permit entrance to this sector.',
} as const;
