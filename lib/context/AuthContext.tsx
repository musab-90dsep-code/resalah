// lib/context/AuthContext.tsx
'use client';

import React from 'react';
import { useAuth as useZustandAuth } from '@/src/hooks/useAuth';

export { useAuth } from '@/src/hooks/useAuth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Since the Zustand store handles global auth state synchronously,
  // we can trigger the hook here to initialize the listener, and just render children.
  useZustandAuth();
  return <>{children}</>;
}

