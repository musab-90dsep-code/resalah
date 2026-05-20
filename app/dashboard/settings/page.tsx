'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Building2, 
  Save, 
  ShieldCheck, 
  Phone, 
  Globe, 
  Sliders, 
  KeyRound
} from 'lucide-react';
import { DASHBOARD_COPY } from '@/lib/copy';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

export default function SettingsPage() {
  const { user, profile, refreshProfile } = useAuth();

  // Settings Workspace profile parameters state
  const [settingsPhone, setSettingsPhone] = useState('');
  const [settingsCompany, setSettingsCompany] = useState('');
  const [settingsIndustry, setSettingsIndustry] = useState('Technology & Software');
  const [settingsScale, setSettingsScale] = useState('11-50');
  const [settingsDisplayName, setSettingsDisplayName] = useState('');

  // Synchronize dynamic parameters with profile/user context parameters
  useEffect(() => {
    if (profile) {
      setSettingsPhone(profile.phone || '');
      setSettingsCompany(profile.company || '');
      setSettingsDisplayName(profile.displayName || '');
    } else if (user) {
      setSettingsDisplayName(user.displayName || '');
    }
  }, [profile, user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Security authorization token expired. Please re-authenticate.");
      return;
    }
    
    const toastId = toast.loading("Syncing security profile parameters in cloud database registries...");
    
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        displayName: settingsDisplayName,
        phone: settingsPhone,
        company: settingsCompany,
        updatedAt: new Date().toISOString()
      });
      
      try {
        await refreshProfile();
      } catch (f) {}
      
      toast.success("Workspace profile updated successfully!", { id: toastId });
    } catch (err: any) {
      console.error(err);
      toast.error("Failed to sync parameters: " + (err.message || "Unknown error"), { id: toastId });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-6"
    >
      {/* Title Header Section */}
      <div className="flex flex-col border-b border-[#1E2D45] pb-4">
        <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
          <Sliders className="size-5.5 text-cyan-400" />
          {DASHBOARD_COPY.SETTINGS.TITLE}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {DASHBOARD_COPY.SETTINGS.SUBTITLE}
        </p>
      </div>

      <form onSubmit={handleSaveProfile} className="flex flex-col gap-5">
        
        {/* Double-span Fields Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Section 1: Principal Details */}
          <div className="border border-[#1E2D45] bg-[#070B14]/40 rounded-xl p-5 flex flex-col gap-4 shadow-lg">
            <h3 className="font-sans font-bold text-sm text-white border-b border-[#1E2D45] pb-2 flex items-center gap-1.5 leading-none">
              <User className="size-4.5 text-cyan-400" />
              {DASHBOARD_COPY.SETTINGS.PERSONAL_INFO}
            </h3>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">FULL DISPLAY NAME</label>
              <input
                type="text"
                value={settingsDisplayName}
                onChange={(e) => setSettingsDisplayName(e.target.value)}
                className="bg-[#0D1526]/40 border border-[#1E2D45] focus:border-cyan-500/80 rounded-lg text-slate-200 text-xs px-3.5 py-2.5 focus:outline-none transition-colors font-sans"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">EMAIL ADDRESS (SECURE LOCK)</label>
              <input
                type="email"
                value={user?.email || 'authenticated@risalahtech.com'}
                disabled
                className="bg-[#0D1526]/20 border border-[#1E2D45]/40 rounded-lg text-slate-500 text-xs px-3.5 py-2.5 focus:outline-none cursor-not-allowed font-mono"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">{DASHBOARD_COPY.SETTINGS.PHONE}</label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-500">
                  <Phone className="size-3.5" />
                </div>
                <input
                  type="text"
                  value={settingsPhone}
                  onChange={(e) => setSettingsPhone(e.target.value)}
                  placeholder="+966 50 000 0000"
                  className="w-full bg-[#0D1526]/40 border border-[#1E2D45] focus:border-cyan-500/80 rounded-lg text-slate-200 text-xs pl-10 pr-3.5 py-2.5 focus:outline-none transition-colors font-sans"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Corporate Details */}
          <div className="border border-[#1E2D45] bg-[#070B14]/40 rounded-xl p-5 flex flex-col gap-4 shadow-lg">
            <h3 className="font-sans font-bold text-sm text-white border-b border-[#1E2D45] pb-2 flex items-center gap-1.5 leading-none">
              <Building2 className="size-4.5 text-cyan-400" />
              {DASHBOARD_COPY.SETTINGS.COMPANY_INFO}
            </h3>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">{DASHBOARD_COPY.SETTINGS.COMPANY}</label>
              <input
                type="text"
                value={settingsCompany}
                onChange={(e) => setSettingsCompany(e.target.value)}
                placeholder="e.g. National Logistics Unit"
                className="bg-[#0D1526]/40 border border-[#1E2D45] focus:border-cyan-500/80 rounded-lg text-slate-200 text-xs px-3.5 py-2.5 focus:outline-none transition-colors font-sans"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">CORE INDUSTRY DIVISION</label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-500">
                  <Globe className="size-3.5" />
                </div>
                <input
                  type="text"
                  value={settingsIndustry}
                  onChange={(e) => setSettingsIndustry(e.target.value)}
                  placeholder="Petrochemical & Heavy Logistics"
                  className="w-full bg-[#0D1526]/40 border border-[#1E2D45] focus:border-cyan-500/80 rounded-lg text-slate-200 text-xs pl-10 pr-3.5 py-2.5 focus:outline-none transition-colors font-sans"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">TEAM SCALE METRIC</label>
              <select
                value={settingsScale}
                onChange={(e) => setSettingsScale(e.target.value)}
                className="bg-[#0D1526]/50 border border-[#1E2D45] focus:border-cyan-500/80 rounded-lg text-[#06B6D4] text-xs px-3.5 py-2.5 focus:outline-none transition-colors cursor-pointer font-sans font-semibold"
              >
                <option value="1-10">1 - 10 Specialists (Early Stage)</option>
                <option value="11-50 font-bold">11 - 50 Specialist Units (Mid Corporate)</option>
                <option value="51-200">51 - 200 Corporate Teams (Major Enterprise)</option>
                <option value="200+">200+ Seats (Conglomerate / Govt Entity)</option>
              </select>
            </div>
          </div>

        </div>

        {/* Footer actions bar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mt-4 bg-[#0D1526]/10 border border-[#1E2D45]/60 p-4 rounded-xl">
          <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1.5 pr-2 select-none">
            <ShieldCheck className="size-4 text-emerald-500 animate-pulse" />
            Workspace credentials verified under regional SLA nodes
          </span>
          <Button
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-600 text-[#0A0F1E] font-bold px-6 py-2.5 rounded-lg flex items-center justify-center gap-1.5 text-xs shadow-md select-none cursor-pointer w-full sm:w-auto"
          >
            <Save className="size-4 text-[#0A0F1E]" />
            Save Profile Parameters
          </Button>
        </div>

      </form>
    </motion.div>
  );
}
