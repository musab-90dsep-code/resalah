'use client';

import React from 'react';
import Link from 'next/link';
import { Layers } from 'lucide-react';
import { GLOBAL_COPY } from '@/lib/copy';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-[#0A0F1E] flex flex-col justify-center items-center px-4 py-12 overflow-hidden select-none font-sans">
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/[0.03] rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/[0.02] rounded-full filter blur-[100px] pointer-events-none" />
      
      {/* Branding Header */}
      <div className="mb-8 flex flex-col items-center">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Layers className="size-5 text-[#0A0F1E] stroke-[2.5]" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
            {GLOBAL_COPY.APP_NAME}
          </span>
        </Link>
        <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-slate-500 font-semibold mt-1.5">
          SECURE PROTOCOL ACCESS
        </span>
      </div>

      {/* Auth Card Container */}
      <div className="w-full max-w-md z-10">
        {children}
      </div>
    </div>
  );
}
