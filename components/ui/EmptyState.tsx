// components/ui/EmptyState.tsx
'use client';

import * as React from 'react';
import { FileQuestion, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  id?: string;
  icon?: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export default function EmptyState({
  id = 'empty-state-card',
  icon: Icon = FileQuestion,
  title,
  description,
  actionText,
  onAction,
}: EmptyStateProps) {
  return (
    <div
      id={id}
      className="flex flex-col items-center justify-center text-center p-8 md:p-12 rounded-lg border border-dashed border-border bg-bg-secondary w-full max-w-lg mx-auto"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bg-tertiary border border-border text-accent-cyan mb-4 animate-pulse">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary tracking-tight mb-2">
        {title}
      </h3>
      <p className="text-sm text-text-secondary max-w-sm mb-6">
        {description}
      </p>
      {actionText && onAction && (
        <Button
          id={`${id}-action-btn`}
          variant="outline"
          size="sm"
          onClick={onAction}
          className="border-accent-cyan/40 text-accent-cyan hover:bg-accent-cyan/10 hover:text-accent-cyan"
        >
          {actionText}
        </Button>
      )}
    </div>
  );
}
