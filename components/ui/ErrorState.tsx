// components/ui/ErrorState.tsx
'use client';

import * as React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ERRORS_COPY } from '@/lib/copy';

interface ErrorStateProps {
  id?: string;
  title?: string;
  description?: string;
  actionText?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  id = 'error-state-card',
  title = ERRORS_COPY.TITLE,
  description = ERRORS_COPY.SUBTITLE,
  actionText,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      id={id}
      className="flex flex-col items-center justify-center text-center p-8 md:p-12 rounded-lg border border-danger/20 bg-bg-secondary w-full max-w-lg mx-auto"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-danger/10 border border-danger/30 text-danger mb-4 animate-bounce">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary tracking-tight mb-2">
        {title}
      </h3>
      <p className="text-sm text-text-secondary max-w-sm mb-6">
        {description}
      </p>
      {onRetry && (
        <Button
          id={`${id}-retry-btn`}
          onClick={onRetry}
          className="bg-danger hover:bg-danger/80 text-text-primary"
        >
          {actionText || 'Retry Operation'}
        </Button>
      )}
    </div>
  );
}
