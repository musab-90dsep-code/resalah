'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  Workflow, 
  Calendar, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Activity, 
  Sparkles,
  Award,
  BookOpen
} from 'lucide-react';
import { DASHBOARD_COPY } from '@/lib/copy';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

// Robust offline mock data matching original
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
    assignedTeam: "Architect Team Alpha (3 Members)",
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
    assignedTeam: "Architect Team Gamma (2 Members)",
    updates: [
      { id: "u_3", message: "Completed system audits on legacy Oracle tables and schemas.", postedByName: "Lead Architect Musab", postedAt: "2026-05-19T09:00:00Z" }
    ]
  }
];

export default function ProjectsPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<any[]>(INITIAL_MOCK_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<any>(INITIAL_MOCK_PROJECTS[0]);
  const [loading, setLoading] = useState(false);

  // Sync projects collection from Firestore
  useEffect(() => {
    if (!user) return;
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const snap = await getDocs(query(collection(db, 'projects'), where('clientId', '==', user.uid)));
        if (!snap.empty) {
          const projs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setProjects(projs);
          setSelectedProject(projs[0]);
        }
      } catch (e) {
        console.warn("Unable to fetch Firestore records during projects load, using sandbox fallback memory.", e);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [user]);

  const handleDiscoveryAction = () => {
    toast.success("Discovery request filed! Solutions routing to regional Lead Engineer Fatima.");
  };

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
            {DASHBOARD_COPY.PROJECTS.TITLE}
          </h2>
          <p className="text-xs text-slate-400 leading-none mt-1">
            {DASHBOARD_COPY.PROJECTS.SUBTITLE}
          </p>
        </div>

        <Button 
          onClick={handleDiscoveryAction}
          className="text-xs h-9 bg-cyan-500 hover:bg-cyan-600 text-[#0A0F1E] font-bold px-4 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-lg"
        >
          <Calendar className="size-3.5" />
          {DASHBOARD_COPY.PROJECTS.CTA_START}
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="border border-[#1E2D45]/40 bg-[#070B14]/40 rounded-xl p-12 text-center text-slate-400 font-sans">
          {DASHBOARD_COPY.PROJECTS.NO_PROJECTS}
        </div>
      ) : (
        <>
          {/* Projects Selection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => {
              const isSelected = selectedProject.id === project.id;
              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#0D1526]/80 border-cyan-500/40 shadow-[0_4px_25px_rgba(0,0,0,0.6)]'
                      : 'bg-[#070B14]/30 border-[#1E2D45] hover:border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-3 gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[8.5px] font-mono font-bold uppercase border leading-none ${
                        project.status === 'development' 
                          ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400' 
                          : 'border-slate-700 bg-slate-800/50 text-slate-400'
                      }`}>
                        {project.status}
                      </span>
                      <span className="font-mono text-[9px] font-bold text-red-500 px-1.5 py-0.5 rounded border border-red-500/20 bg-red-500/5 uppercase leading-none">
                        {project.priority || 'high'}
                      </span>
                    </div>

                    <h3 className="font-sans font-bold text-sm text-white mb-2 leading-snug">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="w-full bg-[#1E2D45] h-1 rounded-full mb-3 overflow-hidden">
                      <div 
                        className="bg-cyan-500 h-full" 
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 font-bold leading-none">
                      <span>{DASHBOARD_COPY.PROJECTS.PROGRESS}: {project.progress}%</span>
                      <span className="text-white">${project.budget.toLocaleString()} {project.currency || 'USD'}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Specification Sheet Details Section */}
          <AnimatePresence mode="wait">
            {selectedProject && (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="border border-[#1E2D45] bg-[#070B14]/40 rounded-xl p-6 shadow-md mt-4 flex flex-col gap-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#1E2D45] pb-3 gap-2">
                  <h3 className="font-sans font-bold text-sm text-white flex items-center gap-2">
                    <Award className="size-4 text-cyan-400" />
                    Spec Sheet Audit Ledger: <span className="text-cyan-400 font-semibold">{selectedProject.title}</span>
                  </h3>
                  <span className="font-mono text-[10px] text-slate-500 font-bold uppercase">ID: {selectedProject.id}</span>
                </div>

                {/* Spec Key Parameters Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
                  <div className="bg-[#0D1526]/50 border border-[#1E2D45]/30 p-4 rounded-lg flex flex-col gap-1">
                    <span className="block text-slate-500 font-mono text-[9px] uppercase tracking-wider leading-none mb-1">
                      START DATE
                    </span>
                    <span className="text-slate-200 font-medium font-sans">
                      {new Date(selectedProject.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="bg-[#0D1526]/50 border border-[#1E2D45]/30 p-4 rounded-lg flex flex-col gap-1">
                    <span className="block text-slate-500 font-mono text-[9px] uppercase tracking-wider leading-none mb-1">
                      {DASHBOARD_COPY.PROJECTS.DEADLINE}
                    </span>
                    <span className="text-slate-200 font-medium font-sans">
                      {new Date(selectedProject.deadline).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="bg-[#0D1526]/50 border border-[#1E2D45]/30 p-4 rounded-lg flex flex-col gap-1">
                    <span className="block text-slate-500 font-mono text-[9px] uppercase tracking-wider leading-none mb-1">
                      {DASHBOARD_COPY.PROJECTS.BUDGET} VALUE
                    </span>
                    <span className="text-cyan-400 font-bold font-sans">
                      ${selectedProject.budget.toLocaleString()} {selectedProject.currency || 'USD'}
                    </span>
                  </div>
                  <div className="bg-[#0D1526]/50 border border-[#1E2D45]/30 p-4 rounded-lg flex flex-col gap-1">
                    <span className="block text-slate-500 font-mono text-[9px] uppercase tracking-wider leading-none mb-1">
                      TEAM ASSIGNED
                    </span>
                    <span className="text-slate-200 font-medium font-sans flex items-center gap-1.5">
                      <Users className="size-3 text-cyan-500" />
                      {selectedProject.assignedTeam || "Development Seating Alpha"}
                    </span>
                  </div>
                </div>

                {/* Architecture Speeds & Stack */}
                <div className="flex flex-col gap-2">
                  <span className="text-slate-400 font-bold font-mono text-[10px] uppercase tracking-wider">
                    {DASHBOARD_COPY.PROJECTS.TECH_STACK}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech: string) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-[#0F1C36]/60 border border-[#1E2D45] font-mono text-[11px] text-cyan-400 font-medium shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Milestone Updates Dispatches for this specific project */}
                {selectedProject.updates && selectedProject.updates.length > 0 && (
                  <div className="flex flex-col gap-3.5 border-t border-[#1E2D45] pt-5">
                    <p className="font-mono text-[10px] font-bold text-blue-400 uppercase tracking-widest leading-none mb-2">
                      {DASHBOARD_COPY.PROJECTS.UPDATES}
                    </p>
                    <div className="flex flex-col gap-3">
                      {selectedProject.updates.map((update: any) => (
                        <div key={update.id} className="bg-[#0C1222]/60 border border-[#1E2D45]/40 p-3.5 rounded-lg flex flex-col gap-1.5 text-xs font-sans text-slate-300">
                          <div className="flex justify-between items-center text-[11px] font-medium text-slate-400">
                            <span className="font-bold text-slate-200">{update.postedByName}</span>
                            <span className="font-mono text-[9px] text-slate-500">{new Date(update.postedAt).toLocaleDateString()}</span>
                          </div>
                          <p className="leading-relaxed text-slate-400">{update.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </motion.div>
  );
}
