// components/ui/Pagination.tsx
'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GLOBAL_COPY } from '@/lib/copy';

interface PaginationProps {
  id?: string;
  currentPage: number;
  hasNextPage: boolean;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export default function Pagination({
  id = 'pagination-controls',
  currentPage,
  hasNextPage,
  onPageChange,
  isLoading = false,
}: PaginationProps) {
  return (
    <div
      id={id}
      className="flex items-center justify-between border-t border-border px-4 py-4 sm:px-6 w-full"
    >
      <div className="flex flex-1 justify-between sm:hidden">
        <Button
          id={`${id}-prev-btn-mobile`}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1 || isLoading}
          variant="outline"
          size="sm"
          className="border-border text-text-secondary hover:text-text-primary"
        >
          {GLOBAL_COPY.COMMON_ACTIONS.PREVIOUS}
        </Button>
        <Button
          id={`${id}-next-btn-mobile`}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage || isLoading}
          variant="outline"
          size="sm"
          className="border-border text-text-secondary hover:text-text-primary ml-3"
        >
          {GLOBAL_COPY.COMMON_ACTIONS.NEXT}
        </Button>
      </div>
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-text-secondary">
            Page <span className="font-semibold text-text-primary">{currentPage}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            id={`${id}-prev-btn`}
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1 || isLoading}
            variant="outline"
            size="sm"
            className="border-border text-text-secondary hover:text-text-primary flex items-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{GLOBAL_COPY.COMMON_ACTIONS.PREVIOUS}</span>
          </Button>
          <Button
            id={`${id}-next-btn`}
            onClick={() => onPageChange(currentPage + 1)}
            disabled={!hasNextPage || isLoading}
            variant="outline"
            size="sm"
            className="border-border text-text-secondary hover:text-text-primary flex items-center gap-1"
          >
            <span>{GLOBAL_COPY.COMMON_ACTIONS.NEXT}</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
