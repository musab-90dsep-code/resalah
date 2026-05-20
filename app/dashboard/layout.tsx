'use client';

import React, { useState } from 'react';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardHeader from '@/components/layout/DashboardHeader';
import MobileNav from '@/components/layout/MobileNav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-slate-100 flex flex-col font-sans select-none overflow-x-hidden">
      {/* Top Header */}
      <DashboardHeader onOpenMobileMenu={() => setIsMobileSidebarOpen(true)} />

      {/* Workspace Frame */}
      <div className="flex-grow flex relative">
        {/* Desktop Sidebar (Left side) */}
        <DashboardSidebar className="hidden lg:flex" />

        {/* Mobile Sidebar Navigation */}
        <MobileNav isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />

        {/* Action Panel Container */}
        <main className="flex-grow w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
