'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  Workflow, 
  DollarSign, 
  AlertCircle,
  ChevronRight,
  TrendingUp,
  LineChart,
  Layers,
  Sparkles,
  CheckCircle,
  Terminal,
  Clock
} from 'lucide-react';
import { DASHBOARD_COPY } from '@/lib/copy';
import { motion } from 'motion/react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

// Unified mock databases for offline-resilience
const INITIAL_MOCK_PROJECTS = [
  {
    id: "proj_01",
    title: "Web3 POS Liquidity Node Middleware",
    description: "Constructing high-throughput cryptographic hooks mapping regional POS terminals directly into Hyperledger fabric channels with sub-second finality constraints.",
    status: "development",
    priority: "critical",
    progress: 74,
    budget: 185000,
    currency: "USD",
    techStack: ["React Native", "Go", "Solidity", "Kubernetes", "gRPC"],
    startDate: "2026-03-01",
    deadline: "2026-07-15",
    updates: [
      { id: "u_1", message: "Cryptographic handshakes validated under high-latency network simulations.", postedByName: "Architect Salim", postedAt: "2026-05-15T10:00:00Z" },
      { id: "u_2", message: "CI/CD deployment script fully configured with automatic sandbox testing loops.", postedByName: "Architect Fatima", postedAt: "2026-05-18T14:30:00Z" }
    ]
  },
  {
    id: "proj_02",
    title: "ERP Ledger Core Integration Engine",
    description: "Re-architecting database pipelines to unify logistics ledgers across multinational branches with standard zero-data-loss warranties.",
    status: "discovery",
    priority: "high",
    progress: 20,
    budget: 95000,
    currency: "USD",
    techStack: ["Next.js", "PostgreSQL", "Kafka", "AWS Lambda"],
    startDate: "2026-05-10",
    deadline: "2026-09-30",
    updates: [
      { id: "u_3", message: "Completed system audits on legacy Oracle tables and schemas.", postedByName: "Lead Architect Musab", postedAt: "2026-05-19T09:00:00Z" }
    ]
  }
];

const INITIAL_MOCK_INVOICES = [
  {
    id: "inv_101",
    invoiceNumber: "INV-2026-004",
    projectTitle: "Web3 POS Liquidity Node",
    status: "sent",
    total: 51750,
    currency: "USD",
    dueDate: "2026-06-01",
  },
  {
    id: "inv_102",
    invoiceNumber: "INV-2026-003",
    projectTitle: "Web3 POS Liquidity Node",
    status: "paid",
    total: 64000,
    currency: "USD",
    dueDate: "2026-04-15",
  }
];

export default function OverviewPage() {
  const { user, profile } = useAuth();
  const [projects, setProjects] = useState<any[]>(INITIAL_MOCK_PROJECTS);
  const [invoices, setInvoices] = useState<any[]>(INITIAL_MOCK_INVOICES);
  const [selectedProject, setSelectedProject] = useState<any>(INITIAL_MOCK_PROJECTS[0]);
  const [loadingDb, setLoadingDb] = useState(false);

  // Load from firestore if user session is active
  useEffect(() => {
    if (!user) return;
    const fetchFirestoreData = async () => {
      setLoadingDb(true);
      try {
        const projSnap = await getDocs(query(collection(db, 'projects'), where('clientId', '==', user.uid)));
        if (!projSnap.empty) {
          const projs = projSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setProjects(projs);
          const activeProj = projs.find(p => p.status === 'development') || projs[0];
          setSelectedProject(activeProj);
        }

        const invSnap = await getDocs(query(collection(db, 'invoices'), where('clientId', '==', user.uid)));
        if (!invSnap.empty) {
          setInvoices(invSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }
      } catch (e) {
        console.warn("Unable to fetch Firestore records during overview render, using sandbox memory profiles.", e);
      } finally {
        setLoadingDb(false);
      }
    };
    fetchFirestoreData();
  }, [user]);

  const totalOutstanding = invoices
    .filter(inv => inv.status !== 'paid')
    .reduce((sum, inv) => sum + inv.total, 0);

  const completedMilestones = selectedProject ? Math.floor((selectedProject.progress / 100) * 5) : 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-6"
    >
      {/* Title Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1E2D45] pb-5">
        <div className="flex flex-col">
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
            {DASHBOARD_COPY.OVERVIEW.TITLE}
          </h2>
          <p className="text-xs text-slate-400 leading-none mt-1">
            {DASHBOARD_COPY.OVERVIEW.WELCOME} <span className="text-cyan-400 font-semibold">{profile?.displayName || user?.displayName || 'Partner Client'}</span>. {DASHBOARD_COPY.OVERVIEW.SUBTITLE}
          </p>
        </div>

        <Link href="/dashboard/messages">
          <Button variant="outline" className="text-xs h-9 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10 cursor-pointer">
            <Sparkles className="size-3.5 mr-1.5" />
            Launch Secure Dispatch
          </Button>
        </Link>
      </div>

      {/* Overview Quick Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1 */}
        <div className="border border-[#1E2D45] bg-[#070B14]/40 p-5 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute right-4 top-4 w-8 h-8 rounded-lg bg-cyan-500/5 flex items-center justify-center">
            <Workflow className="size-4 text-cyan-400" />
          </div>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 font-bold uppercase leading-none block mb-1">
            {DASHBOARD_COPY.OVERVIEW.METRICS.ACTIVE_PROJECTS}
          </span>
          <span className="text-2xl font-sans font-bold text-white leading-none block mb-1.5">
            {projects.length} Nodes
          </span>
          <p className="text-[11px] text-slate-400 leading-normal">Active systems specifications & repos.</p>
        </div>

        {/* Metric 2 */}
        <div className="border border-[#1E2D45] bg-[#070B14]/40 p-5 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute right-4 top-4 w-8 h-8 rounded-lg bg-red-500/5 flex items-center justify-center">
            <DollarSign className="size-4 text-red-400" />
          </div>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 font-bold uppercase leading-none block mb-1">
            {DASHBOARD_COPY.OVERVIEW.METRICS.PENDING_INVOICES}
          </span>
          <span className="text-2xl font-sans font-bold text-white leading-none block mb-1.5">
            ${totalOutstanding.toLocaleString()} {invoices[0]?.currency || 'USD'}
          </span>
          <p className="text-[11px] text-slate-400 leading-normal">Outstanding payment pipelines.</p>
        </div>

        {/* Metric 3 */}
        <div className="border border-[#1E2D45] bg-[#070B14]/40 p-5 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute right-4 top-4 w-8 h-8 rounded-lg bg-emerald-500/5 flex items-center justify-center">
            <CheckCircle className="size-4 text-emerald-400" />
          </div>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 font-bold uppercase leading-none block mb-1">
            {DASHBOARD_COPY.OVERVIEW.METRICS.COMPLETED_MILESTONES}
          </span>
          <span className="text-2xl font-sans font-bold text-white leading-none block mb-1.5">
            {completedMilestones} Units
          </span>
          <p className="text-[11px] text-slate-400 leading-normal">Milestones completed successfully.</p>
        </div>

        {/* Metric 4 */}
        <div className="border border-[#1E2D45] bg-[#070B14]/40 p-5 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute right-4 top-4 w-8 h-8 rounded-lg bg-[#3B82F6]/5 flex items-center justify-center">
            <AlertCircle className="size-4 text-[#3B82F6]" />
          </div>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 font-bold uppercase leading-none block mb-1">
            Execution SLA
          </span>
          <span className="text-2xl font-sans font-bold text-white leading-none block mb-1.5">
            99.4% SLA
          </span>
          <p className="text-[11px] text-slate-400 leading-normal">Performance compile ratios.</p>
        </div>

      </div>

      {/* Main Content Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left Section: Active Project Telemetry */}
        {selectedProject ? (
          <div className="lg:col-span-3 border border-[#1E2D45] bg-[#070B14]/20 p-6 rounded-xl shadow-lg flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest leading-none">
                PRIMARY ACTIVE TARGET
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 leading-none">
                {selectedProject.status}
              </span>
            </div>

            <div className="flex flex-col">
              <h3 className="font-sans font-bold text-lg text-white mb-2 leading-tight">
                {selectedProject.title}
              </h3>
              <p className="font-sans text-xs text-slate-400 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            {/* Visual Build Progress Slider */}
            <div className="flex flex-col gap-2 bg-[#0D1526]/50 border border-[#1E2D45] p-4 rounded-lg">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-medium font-sans">Build Completeness Status</span>
                <span className="font-mono text-cyan-400 font-bold">{selectedProject.progress}%</span>
              </div>
              <div className="w-full bg-[#1E2D45] h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${selectedProject.progress}%` }}
                />
              </div>
            </div>

            {/* Tech Stack Chips */}
            <div className="flex flex-wrap gap-1.5 text-xs">
              {selectedProject.techStack.map((tech: string) => (
                <span key={tech} className="px-2.5 py-1 rounded bg-[#0D1526] border border-[#1E2D45] font-mono text-[10px] text-slate-300 font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="lg:col-span-3 border border-[#1E2D45] bg-[#070B14]/20 p-8 rounded-xl text-center text-slate-400 text-xs">
            {DASHBOARD_COPY.PROJECTS.NO_PROJECTS}
          </div>
        )}

        {/* Right Section: Time update logs dispatches */}
        <div className="lg:col-span-2 border border-[#1E2D45] bg-[#070B14]/20 p-6 rounded-xl shadow-lg flex flex-col">
          <p className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest mb-4 leading-none">
            {DASHBOARD_COPY.OVERVIEW.RECENT_ACTIVITY}
          </p>
          
          {selectedProject && selectedProject.updates && selectedProject.updates.length > 0 ? (
            <div className="flex flex-col gap-4 flex-grow relative pl-4 border-l border-[#1E2D45]">
              {selectedProject.updates.map((update: any) => (
                <div key={update.id} className="relative flex flex-col gap-1 text-xs">
                  {/* Circle on dot */}
                  <div className="absolute -left-[20.5px] top-1 w-3.5 h-3.5 rounded-full bg-[#0A0F1E] border-2 border-cyan-500 flex items-center justify-center">
                    <div className="size-1 bg-cyan-400 rounded-full animate-ping" />
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-200">{update.postedByName}</span>
                    <span className="text-[9px] font-mono text-slate-500">
                      {new Date(update.postedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-400 leading-normal bg-[#0D1526]/40 p-2.5 rounded border border-[#1E2D45]/30 mt-1 font-sans">
                    {update.message}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center flex-grow py-8 text-center text-slate-500 text-xs font-sans">
              {DASHBOARD_COPY.OVERVIEW.NO_ACTIVITY}
            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
}
