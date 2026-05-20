'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Cpu, 
  Workflow, 
  FileText, 
  Terminal, 
  FolderOpen, 
  Bell, 
  Settings, 
  Layers
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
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
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-72 max-w-[80vw] bg-[#0A0F1E] border-r border-[#1E2D45] p-6 flex flex-col gap-6 z-50 lg:hidden"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#1E2D45]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#3B82F6] flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                  <Layers className="size-4.5 text-[#0A0F1E] stroke-[2.5]" />
                </div>
                <p className="font-sans font-bold text-sm tracking-tight text-white">
                  Risalah<span className="text-[#06B6D4]">Tech</span>
                </p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 border border-[#1E2D45] rounded-lg text-slate-400 hover:text-white hover:bg-[#0D1526] transition-all cursor-pointer"
                aria-label="Close menu"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-2">
              <p className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-2 px-3">
                Mobile Navigation
              </p>
              
              {links.map((link) => {
                const isActive = pathname === link.href || (link.id === 'overview' && pathname === '/dashboard');
                
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold select-none transition-all duration-200 cursor-pointer",
                      isActive 
                        ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 text-cyan-400" 
                        : "border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/20"
                    )}
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Footer / Telemetry inside Mobile Menu */}
            <div className="border border-[#1E2D45] rounded-xl p-3 bg-[#0D1526]/40 mt-auto">
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-mono text-[9px] text-[#06B6D4] font-bold">SECURE NODE CONNECT</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
