'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  CheckCheck, 
  Cpu, 
  DollarSign, 
  Terminal, 
  FileCheck, 
  ShieldCheck, 
  Clock, 
  X,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface AlertItem {
  id: string;
  title: string;
  message: string;
  category: 'project' | 'finance' | 'security' | 'system';
  isUnread: boolean;
  time: string;
}

export default function NotificationsPage() {
  const { user } = useAuth();
  
  // Custom telemetered regional dispatches mock data
  const [notifications, setNotifications] = useState<AlertItem[]>([
    {
      id: 'n-1',
      title: 'POS Cryptographic Handshake Approved',
      message: 'Architect Fatima has validated regional POS security channels. Sub-second finality constraint confirmed.',
      category: 'project',
      isUnread: true,
      time: '12 mins ago'
    },
    {
      id: 'n-2',
      title: 'Invoice Statement Settle Confirmed',
      message: 'Milestone 1 Discovery Handshake transaction received. Balance Ledger corrected successfully.',
      category: 'finance',
      isUnread: true,
      time: '3 hours ago'
    },
    {
      id: 'n-3',
      title: 'Credential Token Access Succeeded',
      message: 'Workspace settings synchronized with live Firestore cluster. Handshake validation SHA-256 success.',
      category: 'security',
      isUnread: false,
      time: '1 day ago'
    },
    {
      id: 'n-4',
      title: 'Spec Compile Build SLA Succeeded',
      message: 'Core POS master branch automated CI/CD pipeline built cleanly. 0 critical errors compiled.',
      category: 'system',
      isUnread: false,
      time: '2 days ago'
    }
  ]);
  const [filter, setFilter] = useState<'all' | 'project' | 'finance' | 'security'>('all');

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isUnread: false })));
    toast.success("All telemetric signals marked as reviewed.");
  };

  const handleDeleteItem = (id: string, title: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast.success(`Signal logging node dismissed: ${title}`);
  };

  const handleToggleUnread = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isUnread: !n.isUnread } : n));
  };

  const getIcon = (cat: string) => {
    const classIcon = "size-4 shrink-0 mt-0.5";
    switch (cat) {
      case 'project':
        return <Cpu className={`${classIcon} text-cyan-400`} />;
      case 'finance':
        return <DollarSign className={`${classIcon} text-emerald-400`} />;
      case 'security':
        return <ShieldCheck className={`${classIcon} text-blue-400`} />;
      default:
        return <Terminal className={`${classIcon} text-slate-400`} />;
    }
  };

  const filteredAlerts = notifications.filter(n => filter === 'all' || n.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-6"
    >
      {/* Title Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1E2D45] pb-4">
        <div className="flex flex-col">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
            <Bell className="size-5.5 text-cyan-400 animate-pulse" />
            Alert Signals Feed
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetered notification events & project milestones
          </p>
        </div>

        {notifications.some(n => n.isUnread) && (
          <Button 
            onClick={handleMarkAllRead}
            variant="outline"
            className="text-xs h-9 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10 cursor-pointer flex items-center gap-1.5 font-bold"
          >
            <CheckCheck className="size-4" />
            Mark All As Read
          </Button>
        )}
      </div>

      {/* Category Feeds Filter Drawer */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#1E2D45]/60 pb-2 gap-3 select-none">
          <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
            <FileCheck className="size-3.5 text-cyan-400" />
            DISPATCH STREAM FILTER
          </h3>
          <div className="flex gap-1.5 bg-[#0D1526]/50 border border-[#1E2D45] p-1 rounded-lg">
            {['all', 'project', 'finance', 'security'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-2.5 py-1 rounded text-[10px] font-semibold uppercase font-mono transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-white border border-transparent hover:bg-slate-800/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Alerts List Feed */}
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {filteredAlerts.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border border-[#1E2D45]/40 rounded-xl p-12 text-center text-slate-500 text-xs font-sans select-none"
              >
                No telemetered dispatches matching filter in this workspace.
              </motion.div>
            ) : (
              filteredAlerts.map(alert => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className={`border border-[#1E2D45]/50 bg-[#070B14]/40 hover:bg-[#070B14]/60 rounded-xl p-4 flex gap-4 items-start transition-all relative ${
                    alert.isUnread ? 'before:absolute before:left-0 before:top-4 before:bottom-4 before:w-1 before:bg-cyan-400 before:rounded-r font-medium border-cyan-500/20' : ''
                  }`}
                >
                  {/* Category icon */}
                  <div className="w-8 h-8 rounded-lg bg-[#0F1C36] border border-[#1E2D45] flex items-center justify-center shrink-0">
                    {getIcon(alert.category)}
                  </div>

                  {/* Body textual content */}
                  <div className="flex-grow min-w-0 pr-6 flex flex-col gap-1">
                    <div className="flex justify-between items-center flex-wrap gap-2">
                      <span className="text-xs font-bold text-white tracking-tight leading-tight">{alert.title}</span>
                      <span className="text-[9px] font-mono text-slate-500 font-bold flex items-center gap-1.5 select-none leading-none">
                        <Clock className="size-3 text-slate-600" />
                        {alert.time}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px] leading-relaxed font-sans">{alert.message}</p>
                    {alert.isUnread && (
                      <button 
                        onClick={() => handleToggleUnread(alert.id)}
                        className="text-[9px] font-mono text-cyan-400 hover:underline hover:text-cyan-300 font-semibold uppercase w-max select-none cursor-pointer mt-1"
                      >
                        Mark as reviewed
                      </button>
                    )}
                  </div>

                  {/* Dismiss operation action */}
                  <button
                    onClick={() => handleDeleteItem(alert.id, alert.title)}
                    className="p-1.5 border border-[#1E2D45] hover:border-red-500/30 rounded-lg text-slate-500 hover:text-red-400 transition-colors absolute right-4 top-4 cursor-pointer"
                    title="Dismiss Notification"
                  >
                    <X className="size-3" />
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
