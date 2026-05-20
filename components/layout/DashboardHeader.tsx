'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { Layers, User, LogOut, Menu } from 'lucide-react';
import { toast } from 'sonner';

interface DashboardHeaderProps {
  onOpenMobileMenu?: () => void;
}

export default function DashboardHeader({ onOpenMobileMenu }: DashboardHeaderProps) {
  const router = useRouter();
  const { user, profile, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
      toast.success("Security token wiped. Signing out...");
    } catch (e) {
      router.push('/');
    }
  };

  return (
    <header className="border-b border-[#1E2D45] bg-[#0A0F1E] px-6 py-4 flex justify-between items-center gap-4 shrink-0 shadow-lg relative z-20">
      <div className="flex items-center gap-3">
        {onOpenMobileMenu && (
          <button 
            onClick={onOpenMobileMenu}
            className="p-2 border border-[#1E2D45] rounded-lg text-slate-400 hover:text-white hover:bg-[#0D1526] lg:hidden transition-all duration-200 cursor-pointer"
            aria-label="Open sidebar"
          >
            <Menu className="size-4" />
          </button>
        )}

        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#3B82F6] flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Layers className="size-4.5 text-[#0A0F1E] stroke-[2.5]" />
          </div>
          <div className="font-sans font-bold text-base tracking-tight text-white">
            Risalah<span className="text-[#06B6D4]">TechLabs</span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block leading-none mt-1">
              CLIENT PORTAL
            </span>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2 bg-[#0D1526] border border-[#1E2D45] px-3 py-1.5 sm:px-3.5 rounded-lg text-slate-200">
          <div className="w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center overflow-hidden">
            {profile?.photoURL || user?.photoURL ? (
              <img 
                src={profile?.photoURL || user?.photoURL || ''} 
                alt="Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <User className="size-3 text-cyan-400" />
            )}
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold leading-none">
              {profile?.displayName || user?.displayName || 'Authorized Client'}
            </span>
            <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              Role: Partner Client
            </span>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="p-2 border border-[#1E2D45] rounded-lg hover:bg-red-500/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 transition-colors duration-200 cursor-pointer"
          title="Sign Out"
        >
          <LogOut className="size-4" />
        </button>
      </div>
    </header>
  );
}
