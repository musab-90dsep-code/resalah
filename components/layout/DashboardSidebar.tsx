'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { cn } from '@/lib/utils';
import { 
  Cpu, 
  Workflow, 
  FileText, 
  Terminal, 
  FolderOpen, 
  Bell, 
  Settings, 
  ChevronRight
} from 'lucide-react';

interface DashboardSidebarProps {
  className?: string;
}

export default function DashboardSidebar({ className }: DashboardSidebarProps) {
  const pathname = usePathname();
  const { profile } = useAuth();

  const links = [
    { id: 'overview', label: 'Command Overview', href: '/dashboard/overview', icon: <Cpu className="size-4" /> },
    { id: 'projects', label: 'Projects & Specs', href: '/dashboard/projects', icon: <Workflow className="size-4" /> },
    { id: 'invoices', label: 'Invoices Ledger', href: '/dashboard/invoices', icon: <FileText className="size-4" /> },
    { id: 'messages', label: 'Secure Messages', href: '/dashboard/messages', icon: <Terminal className="size-4" /> },
    { id: 'files', label: 'Files & Vault', href: '/dashboard/files', icon: <FolderOpen className="size-4" /> },
    { id: 'notifications', label: 'Alert Signals', href: '/dashboard/notifications', icon: <Bell className="size-4" /> },
    { id: 'settings', label: 'Workspace Setup', href: '/dashboard/settings', icon: <Settings className="size-4" /> },
  ];

  return (
    <aside className={cn(
      "w-64 border-r border-[#1E2D45] bg-[#070B14]/40 p-5 flex flex-col gap-1.5 shrink-0 select-none min-h-[calc(100vh-73px)]",
      className
    )}>
      <p className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-2 px-3">
        Navigation Rails & Feeds
      </p>

      {links.map((link) => {
        const isActive = pathname === link.href || (link.id === 'overview' && pathname === '/dashboard');
        
        return (
          <Link
            key={link.id}
            href={link.href}
            className={cn(
              "flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold select-none transition-all duration-200 cursor-pointer",
              isActive 
                ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 text-cyan-400" 
                : "border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/20"
            )}
          >
            {link.icon}
            <span>{link.label}</span>
            {isActive && <ChevronRight className="size-3.5 ml-auto text-cyan-500 animate-pulse" />}
          </Link>
        );
      })}

      {/* Core Telemetry Health */}
      <div className="border border-[#1E2D45] rounded-xl p-3 bg-[#0D1526]/40 mt-auto">
        <p className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
          Telemetric Status
        </p>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-[10px] text-emerald-400">SESSION_VERIFIED</span>
        </div>
        <p className="text-[10px] text-slate-500 leading-normal font-sans">
          Your portal session is cryptographically bound and secure.
        </p>
      </div>
    </aside>
  );
}
