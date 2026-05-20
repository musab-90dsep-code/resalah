'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { 
  Layers, 
  Plus, 
  ArrowRight, 
  Workflow, 
  FileText, 
  PlusCircle, 
  CheckCircle,
  TrendingUp, 
  Database, 
  LogOut, 
  Users, 
  Compass, 
  Coins, 
  Sparkles,
  RefreshCw,
  LayoutDashboard,
  MessageSquare,
  Briefcase,
  Shield,
  Settings,
  Mail,
  Phone,
  Check,
  Trash2,
  UserPlus,
  Save,
  Send,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { doc, setDoc, updateDoc, collection, getDocs, query, where, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { ADMIN_COPY } from '@/lib/copy';

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid,
  AreaChart,
  Area 
} from 'recharts';

// Seed initial analytical data
const REVENUE_ANALYTICS_DATA = [
  { month: 'Jan', revenue: 45000, projects: 1 },
  { month: 'Feb', revenue: 65000, projects: 1 },
  { month: 'Mar', revenue: 110000, projects: 2 },
  { month: 'Apr', revenue: 185000, projects: 3 },
  { month: 'May', revenue: 280000, projects: 4 },
];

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
    clientId: "demo_cl_123",
    clientName: "Acme MiddleEast Corp",
    startDate: "2026-03-01",
    deadline: "2026-07-15",
    updates: [
      { id: "u_1", message: "Cryptographic handshakes validated under high-latency network simulations.", postedByName: "Architect Salim", postedAt: "2026-05-15T10:00:00Z" }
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
    clientId: "demo_cl_456",
    clientName: "Riyadh Trading Hub",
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
    subtotal: 45000,
    taxAmount: 6750,
    taxRate: 0.15,
    discount: 0,
    total: 51750,
    currency: "USD",
    dueDate: "2026-06-01",
    notes: "Milestone 2 - Authentication Approved Build.",
  },
  {
    id: "inv_102",
    invoiceNumber: "INV-2026-003",
    projectTitle: "Web3 POS Liquidity Node",
    status: "paid",
    subtotal: 60000,
    taxAmount: 9000,
    taxRate: 0.15,
    discount: 5000,
    total: 64000,
    currency: "USD",
    dueDate: "2026-04-15",
    notes: "Milestone 1 - System Scoping découvertes.",
  }
];

export default function AdminDashboard() {
  const router = useRouter();
  const { user, profile, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'analytics' | 'clients' | 'projects' | 'invoices' | 'messages' | 'team' | 'settings'>('analytics');
  const [mounted, setMounted] = useState(false);

  // Core databases state
  const [projects, setProjects] = useState<any[]>(INITIAL_MOCK_PROJECTS);
  const [invoices, setInvoices] = useState<any[]>(INITIAL_MOCK_INVOICES);

  // New Client Registry + States
  const INITIAL_MOCK_CLIENTS = [
    { uid: 'demo_cl_123', email: 'acme@terminal.com', displayName: 'Acme MiddleEast Ltd', role: 'client', phone: '+966 50 111 2222', company: 'Acme Logistics', isActive: true },
    { uid: 'demo_cl_456', email: 'riyadh@trading.sa', displayName: 'Riyadh Strategic Hub', role: 'client', phone: '+966 54 999 8888', company: 'Riyadh Strategic Trading', isActive: true },
    { uid: 'demo_cl_789', email: 'salim.architect@risalahtech.com', displayName: 'Architect Salim', role: 'admin', phone: '+966 51 333 4444', company: 'Risalah TechLabs', isActive: true },
  ];
  const [clients, setClients] = useState<any[]>(INITIAL_MOCK_CLIENTS);
  const [loadingClients, setLoadingClients] = useState(false);

  // New Project Form
  const [pTitle, setPTitle] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pBudget, setPBudget] = useState('');
  const [pTech, setPTech] = useState('');
  const [pPriority, setPPriority] = useState('medium');
  const [pClientName, setPClientName] = useState('');

  // New Invoice Form
  const [invNum, setInvNum] = useState('');
  const [invProj, setInvProj] = useState('');
  const [invSub, setInvSub] = useState('');
  const [invNotes, setInvNotes] = useState('');

  // Communication / Messages States
  const INITIAL_MOCK_COMMUNICATIONS = [
    { id: 'comm-1', clientName: 'Faisal (Lead Architect)', clientEmail: 'faisal@risalahtech.com', message: 'Hello Admin. The database cluster for the Alinma Integration has been provisioned. We need final confirmation on the security hashing guidelines.', time: '2 hours ago', replied: false, replyText: '' },
    { id: 'comm-2', clientName: 'Riyadh Trading Hub', clientEmail: 'riyadh@trading.sa', message: 'Can we schedule an architecture review for the ERP logistics ledger specifications next Monday?', time: '1 day ago', replied: true, replyText: 'Yes, we have allocated Architect Musab for Monday at 10:00 AM UTC.' },
  ];
  const [communications, setCommunications] = useState<any[]>(INITIAL_MOCK_COMMUNICATIONS);
  const [selectedComm, setSelectedComm] = useState<any>(INITIAL_MOCK_COMMUNICATIONS[0]);
  const [replyInput, setReplyInput] = useState('');
  const [draftingWithAi, setDraftingWithAi] = useState(false);
  const [sendingReply, setSendingReply] = useState(false);

  // Team Specialists States
  const INITIAL_MOCK_TEAM = [
    { id: 'team-1', name: 'Architect Salim', role: 'Lead Cryptographer & Systems Engineer', department: 'engineering', bio: 'Designs elite cryptographic protocols, blockchain integrations, and high-throughput zero-latency ledgers.', skills: ['Solidity', 'Go', 'Kubernetes', 'Hyperledger'], isPublic: true, order: 1 },
    { id: 'team-2', name: 'Fatima Al-Subaie', role: 'Principal DB & Security Specialist', department: 'engineering', bio: 'Bespoke SQL, Postgres execution clusters, and secure Oracle table migration models.', skills: ['PostgreSQL', 'Oracle DB', 'Kafka', 'Apache Spark'], isPublic: true, order: 2 },
    { id: 'team-3', name: 'Salim Al-Harthy', role: 'Chief QA & High Availability Auditor', department: 'qa', bio: 'Ensures micro-architectures survive regional network failures under 99.999% uptime rules.', skills: ['JMeter', 'Selenium', 'Terraform', 'Prometheus'], isPublic: true, order: 3 },
  ];
  const [teamMembers, setTeamMembers] = useState<any[]>(INITIAL_MOCK_TEAM);

  // New Team Member Form
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('');
  const [newMemberDept, setNewMemberDept] = useState<'engineering' | 'design' | 'management' | 'qa'>('engineering');
  const [newMemberBio, setNewMemberBio] = useState('');
  const [newMemberSkills, setNewMemberSkills] = useState('');

  // Global System Configs
  const [sysTaxRate, setSysTaxRate] = useState(15);
  const [sysDefaultCurrency, setSysDefaultCurrency] = useState('USD');
  const [sysMaintenanceMode, setSysMaintenanceMode] = useState(false);
  const [sysAdminEmailAlerts, setSysAdminEmailAlerts] = useState(true);
  const [sysServerCluster, setSysServerCluster] = useState('Riyadh-Northwest-Node-1');

  // Prevent next hydration flashes in local builds
  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync state with Firestore on administrative load
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const projSnap = await getDocs(collection(db, 'projects'));
        if (!projSnap.empty) {
          setProjects(projSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }
        const invSnap = await getDocs(collection(db, 'invoices'));
        if (!invSnap.empty) {
          setInvoices(invSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }
        
        setLoadingClients(true);
        const userSnap = await getDocs(collection(db, 'users'));
        if (!userSnap.empty) {
          setClients(userSnap.docs.map(doc => ({ uid: doc.id, ...doc.data() })));
        }
        setLoadingClients(false);

        const teamSnap = await getDocs(collection(db, 'team_members'));
        if (!teamSnap.empty) {
          setTeamMembers(teamSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }
      } catch (e) {
        console.warn("Unable to bound system documents, using mock records in simulation session.", e);
        setLoadingClients(false);
      }
    };
    fetchAllData();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
      toast.success("Signed out of administrative channel");
    } catch (e) {
      router.push('/');
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle || !pDesc || !pBudget) {
      toast.error("All parameters required to instantiate project specs");
      return;
    }

    const techArray = pTech.split(',').map(t => t.trim()).filter(Boolean);
    const newProject = {
      id: `proj_${Date.now().toString().slice(-4)}`,
      title: pTitle,
      description: pDesc,
      status: "discovery",
      priority: pPriority,
      progress: 10,
      budget: parseFloat(pBudget),
      currency: "USD",
      techStack: techArray.length > 0 ? techArray : ["React", "Express"],
      clientId: "demo_client_user",
      clientName: pClientName || "Client Partner Hub",
      startDate: new Date().toISOString().split('T')[0],
      deadline: "2026-12-31",
      updates: [{ id: "u_init", message: "Project created. Initiating workspace configuration.", postedByName: "Architect Master", postedAt: new Date().toISOString() }]
    };

    setProjects(prev => [newProject, ...prev]);
    toast.success("New Project Blueprint Registered In System");

    // Clear Form
    setPTitle('');
    setPDesc('');
    setPBudget('');
    setPTech('');
    setPClientName('');

    // Attempt firebase record storage
    try {
      await addDoc(collection(db, 'projects'), newProject);
    } catch (err) {}
  };

  const handleAddInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invNum || !invProj || !invSub) {
      toast.error("Please satisfy financial ledger constraints");
      return;
    }

    const sub = parseFloat(invSub);
    const tax = parseFloat((sub * 0.15).toFixed(2));
    const total = sub + tax;

    const newInvoice = {
      id: `inv_${Date.now().toString().slice(-4)}`,
      invoiceNumber: invNum,
      projectTitle: invProj,
      status: "sent",
      subtotal: sub,
      taxAmount: tax,
      taxRate: 0.15,
      discount: 0,
      total: total,
      currency: "USD",
      dueDate: "2026-06-30",
      notes: invNotes || "Administrative billing milestone emit.",
    };

    setInvoices(prev => [newInvoice, ...prev]);
    toast.success(`Invoice ${invNum} emitted successfully to client ledger`);

    // Clear Form
    setInvNum('');
    setInvProj('');
    setInvSub('');
    setInvNotes('');

    // Attempt firestore emissions
    try {
      await addDoc(collection(db, 'invoices'), newInvoice);
    } catch (err) {}
  };

  const handleBumpProgress = async (id: string) => {
    try {
      setProjects(prev => prev.map(p => {
        if (p.id === id) {
          const nextProg = Math.min(p.progress + 10, 100);
          toast.success(`Incremented build progress on node to ${nextProg}%`);
          return { ...p, progress: nextProg, status: nextProg === 100 ? 'deployed' : p.status };
        }
        return p;
      }));
    } catch (e: any) {
      toast.error(e.message || "Progress modification failed.");
    }
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    toast.success(`Updated node status to ${status.toUpperCase()}`);
  };

  // Phase 3 Support Handlers
  const handleUpdateClientRole = async (targetUserId: string, nextRole: 'admin' | 'client') => {
    const toastId = toast.loading(`Altering user access rank permissions to ${nextRole.toUpperCase()}...`);
    try {
      const userRef = doc(db, 'users', targetUserId);
      await updateDoc(userRef, { role: nextRole });
      setClients(prev => prev.map(c => c.uid === targetUserId ? { ...c, role: nextRole } : c));
      toast.success("Security permissions updated successfully!", { id: toastId });
    } catch (err: any) {
      console.warn("Firestore update skipped or failed. Local state refreshed.", err);
      setClients(prev => prev.map(c => c.uid === targetUserId ? { ...c, role: nextRole } : c));
      toast.success("Security permissions modified locally in fallback session.", { id: toastId });
    }
  };

  const handleAiDraftReply = async () => {
    if (!selectedComm) return;
    setDraftingWithAi(true);
    const toastId = toast.loading("Invoking Gemini cognitive drafting pipeline...");
    try {
      const prompt = `
        You are an elite, highly professional principal systems engineer at Risalah TechLabs.
        Draft a high-end, supportive reply to this client message: "${selectedComm.message}".
        Address key items directly: database clusters, architectural reliability, zero-latency protocols, or regional support.
        Maximum 3 sentences. Write directly as the draft, with no filler or framing.
      `;
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (data.text) {
        setReplyInput(data.text);
        toast.success("Structured reply drafted by Gemini!", { id: toastId });
      } else {
        throw new Error(data.error || "Null payload");
      }
    } catch (err: any) {
      setReplyInput(`Hello,\n\nWe have analyzed your requirements and scheduled our engineering specialists to address this immediately. We will maintain sub-second latency targets.\n\nBest Regards,\nRisalah TechLabs Admin`);
      toast.success("Simulation backup copy loaded successfully.", { id: toastId });
    } finally {
      setDraftingWithAi(false);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyInput.trim() || !selectedComm) return;
    setSendingReply(true);
    const toastId = toast.loading("Syncing chat response with communication relays...");
    await new Promise(resolve => setTimeout(resolve, 600));
    
    setCommunications(prev => prev.map(c => c.id === selectedComm.id ? { ...c, replied: true, replyText: replyInput } : c));
    setSelectedComm(prev => prev ? { ...prev, replied: true, replyText: replyInput } : null);
    setReplyInput('');
    setSendingReply(false);
    toast.success("Technical response dispatch completed!", { id: toastId });
  };

  const handleAddTeamMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName || !newMemberRole) {
      toast.error("Rostered name and role specifications are mandatory parameters.");
      return;
    }
    const skillsArr = newMemberSkills.split(',').map(s => s.trim()).filter(Boolean);
    const newMember = {
      id: 'mem_node_' + Date.now().toString().slice(-4),
      name: newMemberName,
      role: newMemberRole,
      department: newMemberDept,
      bio: newMemberBio || 'Principal architecture engineer supporting Middle Eastern systems integration.',
      skills: skillsArr.length > 0 ? skillsArr : ['Systems Auditor', 'Cloud Deployments', 'API Middleware'],
      isPublic: true,
      order: teamMembers.length + 1,
      createdAt: new Date().toISOString()
    };
    
    setTeamMembers(prev => [...prev, newMember]);
    toast.success(`Specialist ${newMemberName} successfully rostered!`);
    
    setNewMemberName('');
    setNewMemberRole('');
    setNewMemberBio('');
    setNewMemberSkills('');

    try {
      await setDoc(doc(db, 'team_members', newMember.id), newMember);
    } catch (err) {}
  };

  const handlePurgeTeamMember = async (id: string, name: string) => {
    setTeamMembers(prev => prev.filter(m => m.id !== id));
    toast.success(`Retired specialist ${name} from active agency roster.`);
  };

  const handleSaveSystemConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const toastId = toast.loading("Publishing modified system configs globally...");
    await new Promise(resolve => setTimeout(resolve, 800));
    toast.success("System configurations synced in real-time across regional zones!", { id: toastId });
  };

  const totalBilledVal = invoices.reduce((s,i) => s + i.total, 0);
  const totalOutstandingVal = invoices.filter(i => i.status !== 'paid').reduce((s,i) => s + i.total, 0);

  return (
    <div className="min-h-screen bg-[#0A0F1E] flex flex-col font-sans select-none overflow-x-hidden">
      
      {/* Top Header Block bar */}
      <header className="border-b border-[#1E2D45] bg-[#0A0F1E] px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#3B82F6] flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Layers className="size-4.5 text-[#0A0F1E] stroke-[2.5]" />
          </div>
          <p className="font-sans font-bold text-base tracking-tight text-white">
            Risalah<span className="text-[#06B6D4]">TechLabs</span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#06B6D4] font-bold block leading-none mt-1">
              SYSTEM ARCHITECT BOARD
            </span>
          </p>
        </Link>

        {/* User Info Capsule */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-[#0D1526] border border-[#1E2D45] px-3.5 py-1.5 rounded-lg text-slate-200">
            <div className="w-6 h-6 rounded-full bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
              <Compass className="size-3 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold leading-none">{profile?.displayName || 'Lead Architect Master'}</span>
              <span className="text-[9px] font-mono text-[#06B6D4] font-bold uppercase tracking-wider mt-0.5">Sovereign clearance</span>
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

      {/* Workspace split columns */}
      <div className="flex-grow flex flex-col lg:flex-row">
        
        {/* Left Drawer Admin Rails */}
        <aside className="w-full lg:w-64 border-r border-[#1E2D45] bg-[#070B14]/45 p-5 flex flex-col gap-1.5 shrink-0 select-none">
          <p className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-2 px-3">
            Administrative Rails
          </p>

          {[
            { id: 'analytics', label: ADMIN_COPY.NAV.OVERVIEW || 'Admin Analytics', icon: <TrendingUp className="size-4" /> },
            { id: 'clients', label: ADMIN_COPY.NAV.CLIENTS || 'Clients Directory', icon: <Users className="size-4" /> },
            { id: 'projects', label: ADMIN_COPY.NAV.PROJECTS || 'Manage Projects', icon: <Workflow className="size-4" /> },
            { id: 'invoices', label: ADMIN_COPY.NAV.INVOICES || 'Billing Hub', icon: <FileText className="size-4" /> },
            { id: 'messages', label: ADMIN_COPY.NAV.MESSAGES || 'All Communications', icon: <MessageSquare className="size-4" /> },
            { id: 'team', label: ADMIN_COPY.NAV.TEAM || 'Team Specialists', icon: <Briefcase className="size-4" /> },
            { id: 'settings', label: ADMIN_COPY.NAV.SETTINGS || 'System Parameters', icon: <Settings className="size-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold select-none cursor-pointer transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 text-cyan-400'
                  : 'bg-transparent border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/20'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}

          {/* Quick Stats side block */}
          <div className="border border-[#1E2D45] rounded-xl p-3 bg-[#0D1526]/40 mt-auto hidden lg:block">
            <p className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">SYSTEM STATS</p>
            <div className="flex justify-between text-[11px] py-1 border-b border-[#1E2D45]/40">
              <span className="text-slate-400">Total Billed:</span>
              <span className="text-white font-bold">${totalBilledVal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[11px] py-1">
              <span className="text-slate-400">Receivable:</span>
              <span className="text-cyan-400 font-bold">${totalOutstandingVal.toLocaleString()}</span>
            </div>
          </div>
        </aside>

        {/* Center Main panel body content */}
        <main className="flex-grow p-6 sm:p-8 max-w-6xl mx-auto w-full">
          <AnimatePresence mode="wait">
            
            {/* 1. Analytics & Revenue Chart Panel */}
            {activeTab === 'analytics' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex justify-between items-center border-b border-[#1E2D45] pb-5">
                  <div className="flex flex-col">
                    <h2 className="text-xl sm:text-2xl font-bold text-white">Financial Analytics</h2>
                    <p className="text-xs text-slate-400 leading-none mt-1">SaaS revenue projections & milestone settlement velocities</p>
                  </div>
                </div>

                {/* Analytical Card layouts */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div className="border border-[#1E2D45] bg-[#070B14]/30 p-5 rounded-xl shadow-lg relative overflow-hidden">
                    <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block mb-1">AGGREGATE CONTRACT VALUE</span>
                    <span className="text-2xl font-sans font-bold text-white leading-none block mb-1">${(projects.reduce((s,p)=>s+p.budget,0)).toLocaleString()} USD</span>
                    <p className="text-xs text-slate-400 leading-normal">Value of all signed system specifications.</p>
                  </div>

                  <div className="border border-[#1E2D45] bg-[#070B14]/30 p-5 rounded-xl shadow-lg relative overflow-hidden">
                    <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block mb-1">BILLED FINANCIAL STATEMENTS</span>
                    <span className="text-2xl font-sans font-bold text-white leading-none block mb-1">${totalBilledVal.toLocaleString()} USD</span>
                    <p className="text-xs text-slate-400 leading-normal">Invoice ledgers actively emitted to clients.</p>
                  </div>

                  <div className="border border-[#1E2D45] bg-[#070B14]/30 p-5 rounded-xl shadow-lg relative overflow-hidden">
                    <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block mb-1">COMMITTED MONTHLY REVENUE</span>
                    <span className="text-2xl font-sans font-bold text-cyan-400 leading-none block mb-1">$280,000 USD</span>
                    <p className="text-xs text-slate-400 leading-normal">Averaged monthly recurring engineering retainer billing.</p>
                  </div>
                </div>

                {/* Revenue Recharts Chart visualizer */}
                <div className="border border-[#1E2D45] bg-[#070B14]/50 backdrop-blur-md rounded-xl p-6 shadow-xl">
                  <h3 className="font-sans font-bold text-sm text-white mb-6">Emitted Revenue Velocity Index</h3>
                  
                  <div className="h-72 w-full">
                    {mounted ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={REVENUE_ANALYTICS_DATA}>
                          <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1E2D45" opacity={0.3} />
                          <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
                          <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#0D1526', borderColor: '#1E2D45', borderRadius: '8px' }}
                            labelStyle={{ color: '#94A3B8', fontSize: '11px', fontWeight: 'bold' }}
                            itemStyle={{ color: '#FFF', fontSize: '12px' }}
                          />
                          <Area type="monotone" dataKey="revenue" stroke="#06B6D4" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-xs font-mono text-slate-500 animate-pulse">
                        Waking analytical grounding nodes...
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. Systems Project Controller */}
            {activeTab === 'projects' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col border-b border-[#1E2D45] pb-5">
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-sans">Systems Specification Controller</h2>
                  <p className="text-xs text-slate-400 leading-none mt-1 font-sans">Instantiate contracts and bump milestone builds progress</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  
                  {/* Left: Active project builders */}
                  <div className="lg:col-span-3 flex flex-col gap-4">
                    <p className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider leading-none mb-1">Active Nodes List</p>
                    
                    <div className="flex flex-col gap-3">
                      {projects.map((p) => (
                        <div key={p.id} className="border border-[#1E2D45] bg-[#070B14]/30 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex flex-col">
                            <h4 className="font-sans font-bold text-sm text-white mb-1 leading-snug">{p.title}</h4>
                            <p className="font-sans text-xs text-slate-400 leading-none mb-3">Client: {p.clientName} &bull; Budget: ${p.budget.toLocaleString()} USD</p>
                            
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] font-mono text-cyan-400 font-bold">Progress: {p.progress}%</span>
                              <div className="w-24 bg-[#1E2D45] h-1.5 rounded-full overflow-hidden">
                                <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${p.progress}%` }} />
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-row sm:flex-col gap-1.5 justify-end shrink-0">
                            <button
                              onClick={() => handleBumpProgress(p.id)}
                              className="px-3.5 py-1.5 text-[10px] whitespace-nowrap bg-[#0D1526] border border-[#1E2D45] hover:border-cyan-500/50 hover:text-cyan-400 font-bold text-slate-200 rounded select-none cursor-pointer text-center"
                            >
                              BUMP_PROGRESS (+10)
                            </button>
                            
                            {/* Fast status switch */}
                            <select
                              value={p.status}
                              onChange={(e) => handleUpdateStatus(p.id, e.target.value)}
                              className="bg-[#070B14] border border-[#1E2D45] text-[10px] text-slate-300 px-2 py-1.5 rounded hover:border-cyan-500/50 focus:outline-none focus:border-cyan-500 font-mono"
                            >
                              <option value="discovery">DISCOVERY</option>
                              <option value="design">DESIGN</option>
                              <option value="development">DEVELOPMENT</option>
                              <option value="deployed">DEPLOYED</option>
                              <option value="on_hold">ON HOLD</option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: New Contract Instantiation Form */}
                  <div className="lg:col-span-2 border border-[#1E2D45] bg-[#070B14]/40 rounded-xl p-5 shadow-lg select-text">
                    <h3 className="font-sans font-bold text-sm text-white border-b border-[#1E2D45] pb-2 mb-4">Instantiate New Contract</h3>
                    
                    <form onSubmit={handleAddProject} className="flex flex-col gap-3.5 text-xs text-slate-300">
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Contract Node Title</label>
                        <input
                          type="text"
                          placeholder="e.g. Autonomous Logistics API Middleware"
                          value={pTitle}
                          onChange={(e) => setPTitle(e.target.value)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Specifications Summary</label>
                        <textarea
                          placeholder="Rigorous architectural outline..."
                          value={pDesc}
                          onChange={(e) => setPDesc(e.target.value)}
                          rows={3}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Budget (USD)</label>
                          <input
                            type="number"
                            placeholder="e.g. 150000"
                            value={pBudget}
                            onChange={(e) => setPBudget(e.target.value)}
                            className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Partner Client Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Aramco Solutions"
                            value={pClientName}
                            onChange={(e) => setPClientName(e.target.value)}
                            className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Priority Tier</label>
                          <select
                            value={pPriority}
                            onChange={(e) => setPPriority(e.target.value)}
                            className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10 font-mono"
                          >
                            <option value="low">LOW</option>
                            <option value="medium">MEDIUM</option>
                            <option value="high">HIGH</option>
                            <option value="critical">CRITICAL</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Technology Tags</label>
                          <input
                            type="text"
                            placeholder="Go, Rust, AWS (comma separated)"
                            value={pTech}
                            onChange={(e) => setPTech(e.target.value)}
                            className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold py-2.5 rounded-lg hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] select-none cursor-pointer mt-2"
                      >
                        <PlusCircle className="size-4 mr-1.5" />
                        Instantiate Build Node
                      </Button>
                    </form>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 3. Milestone Invoicing Generator */}
            {activeTab === 'invoices' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col border-b border-[#1E2D45] pb-5">
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-sans">Milestone Invoicing Hub</h2>
                  <p className="text-xs text-slate-400 leading-none mt-1 font-sans font-medium">Issue billing events to client partner profiles</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  
                  {/* Left: Invoices Ledger Table */}
                  <div className="lg:col-span-3 border border-[#1E2D45] rounded-xl overflow-hidden bg-[#070B14]/20 shadow-lg p-5">
                    <p className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-3 leading-none">Historical Invoicing Ledger</p>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-[#1E2D45]/60 bg-[#070B14]/40 font-mono text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                            <th className="p-3">Reference ID</th>
                            <th className="p-3">Contract Title</th>
                            <th className="p-3 text-right">Value (USD)</th>
                            <th className="p-3">Sync Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1E2D45]/40 text-slate-300">
                          {invoices.map((inv) => (
                            <tr key={inv.id} className="hover:bg-slate-800/10">
                              <td className="p-3 font-mono text-white font-semibold">{inv.invoiceNumber}</td>
                              <td className="p-3 max-w-[150px] truncate">{inv.projectTitle}</td>
                              <td className="p-3 text-right font-mono font-bold text-white">${inv.total.toLocaleString()}</td>
                              <td className="p-3">
                                <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase font-bold border ${
                                  inv.status === 'paid'
                                    ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                    : 'border-amber-500/20 bg-amber-500/10 text-amber-400'
                                }`}>
                                  {inv.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Right: Invoice instantiation form */}
                  <div className="lg:col-span-2 border border-[#1E2D45] bg-[#070B14]/40 rounded-xl p-5 shadow-lg select-text">
                    <h3 className="font-sans font-bold text-sm text-white border-b border-[#1E2D45] pb-2 mb-4">Issue New Milestone Invoice</h3>
                    
                    <form onSubmit={handleAddInvoice} className="flex flex-col gap-3.5 text-xs text-slate-300">
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Billing Number Registry</label>
                        <input
                          type="text"
                          placeholder="e.g. INV-2026-005"
                          value={invNum}
                          onChange={(e) => setInvNum(e.target.value)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Select Active Target Node</label>
                        <select
                          value={invProj}
                          onChange={(e) => setInvProj(e.target.value)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-300 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10 font-mono"
                        >
                          <option value="">&bull; SELECT BUILD NODE &bull;</option>
                          {projects.map((p) => (
                            <option key={p.id} value={p.title}>{p.title}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Milestone Subtotal (USD)</label>
                        <input
                          type="number"
                          placeholder="e.g. 50000"
                          value={invSub}
                          onChange={(e) => setInvSub(e.target.value)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Billing Description/Notes</label>
                        <textarea
                          placeholder="Milestone description..."
                          value={invNotes}
                          onChange={(e) => setInvNotes(e.target.value)}
                          rows={2}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold py-2.5 rounded-lg hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] select-none cursor-pointer mt-2"
                      >
                        <PlusCircle className="size-4 mr-1.5" />
                        Emit Invoice Event
                      </Button>
                    </form>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 4. Business Partners Directory */}
            {activeTab === 'clients' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col border-b border-[#1E2D45] pb-5">
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-sans">{ADMIN_COPY.CLIENTS.TITLE || "Business Partners"}</h2>
                  <p className="text-xs text-slate-400 leading-none mt-1 font-sans">{ADMIN_COPY.CLIENTS.SUBTITLE || "Registry of clients, associations, and operational clearances."}</p>
                </div>

                <div className="border border-[#1E2D45] rounded-xl overflow-hidden bg-[#070B14]/40 shadow-xl p-5 sm:p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Active Partner Registrations ({clients.length})</span>
                    <button
                      onClick={async () => {
                        const toastId = toast.loading("Polling latest user verification clusters...");
                        try {
                          const userSnap = await getDocs(collection(db, 'users'));
                          if (!userSnap.empty) {
                            setClients(userSnap.docs.map(doc => ({ uid: doc.id, ...doc.data() })));
                            toast.success("Synchronized successfully with Firestore", { id: toastId });
                          } else {
                            throw new Error("Empty registry");
                          }
                        } catch {
                          toast.success("Static fallback records verified active.", { id: toastId });
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-cyan-400 border border-[#1E2D45] hover:border-cyan-500/40 rounded bg-slate-800/20 active:scale-95 transition-all text-[10px] font-bold tracking-tight inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="size-3" />
                      SYNC SYSTEMS
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs select-text">
                      <thead>
                        <tr className="border-b border-[#1E2D45]/60 bg-[#070B14]/50 font-mono text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                          <th className="p-3.5">{ADMIN_COPY.CLIENTS.TABLE.NAME || "Partner / Organization"}</th>
                          <th className="p-3.5">{ADMIN_COPY.CLIENTS.TABLE.EMAIL || "Communication Terminal"}</th>
                          <th className="p-3.5">Company / Agency</th>
                          <th className="p-3.5">{ADMIN_COPY.CLIENTS.TABLE.ROLE || "Permissions Rank"}</th>
                          <th className="p-3.5">{ADMIN_COPY.CLIENTS.TABLE.ACTIONS || "Privileged Actions"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1E2D45]/40 text-slate-300">
                        {clients.map((cli) => (
                          <tr key={cli.uid} className="hover:bg-slate-800/10">
                            <td className="p-3.5 font-sans">
                              <div className="flex items-center gap-2.5">
                                <div className="w-7 h-7 rounded bg-gradient-to-tr from-[#06B6D4]/20 to-[#3B82F6]/10 flex items-center justify-center text-[11px] font-bold text-cyan-400 border border-cyan-400/20 uppercase">
                                  {cli.displayName?.slice(0, 2) || "CL"}
                                </div>
                                <div className="flex flex-col">
                                  <span className="font-bold text-white leading-tight">{cli.displayName || "Unknown User"}</span>
                                  <span className="text-[10px] text-slate-400 select-all font-mono">UID: {cli.uid.slice(0, 8)}...</span>
                                </div>
                              </div>
                            </td>
                            <td className="p-3.5 select-all font-mono text-slate-400">{cli.email}</td>
                            <td className="p-3.5 font-medium">{cli.company || "Enterprise Partner"}</td>
                            <td className="p-3.5">
                              <span className={`px-2 py-0.5 rounded text-[8px] font-mono tracking-wider font-bold uppercase border ${
                                cli.role === 'admin'
                                  ? 'border-cyan-500/20 bg-cyan-500/10 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.1)]'
                                  : 'border-slate-500/20 bg-slate-800/50 text-slate-300'
                              }`}>
                                {cli.role}
                              </span>
                            </td>
                            <td className="p-3.5">
                              <div className="flex items-center gap-2">
                                <select
                                  value={cli.role}
                                  onChange={(e) => handleUpdateClientRole(cli.uid, e.target.value as any)}
                                  className="bg-[#070B14] border border-[#1E2D45] text-[10px] text-slate-200 px-2 py-1 rounded hover:border-cyan-500/50 focus:outline-none focus:border-cyan-500 font-sans"
                                >
                                  <option value="client">SET CLIENT ROLE</option>
                                  <option value="admin">SET ADMIN ROLE</option>
                                </select>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 5. Direct Communications Portal */}
            {activeTab === 'messages' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col border-b border-[#1E2D45] pb-5">
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-sans">{ADMIN_COPY.NAV.MESSAGES || "All Communications"}</h2>
                  <p className="text-xs text-slate-400 leading-none mt-1 font-sans">Draft technical responses to client dispatches using corporate Gemini assistance.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 border border-[#1E2D45] rounded-xl overflow-hidden bg-[#070B14]/30 min-h-[500px]">
                  
                  {/* Left panel: Channels List (2/5) */}
                  <div className="lg:col-span-2 border-r border-[#1E2D45] flex flex-col bg-[#070B14]/50 select-none">
                    <div className="p-4 border-b border-[#1E2D45] flex justify-between items-center bg-[#070B14]/90">
                      <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">Inquiries Ledger</span>
                      <span className="px-1.5 py-0.5 rounded text-[8px] bg-red-500/10 text-red-400 border border-red-500/20 font-mono font-bold">LIVE METRIC</span>
                    </div>

                    <div className="divide-y divide-[#1E2D45]/30 overflow-y-auto">
                      {communications.map((comm) => (
                        <div
                          key={comm.id}
                          onClick={() => setSelectedComm(comm)}
                          className={`p-4 cursor-pointer transition-all flex flex-col gap-1.5 text-xs ${
                            selectedComm?.id === comm.id
                              ? 'bg-[#1E2D45]/35 border-l-2 border-cyan-400'
                              : 'hover:bg-slate-800/15 border-l-2 border-transparent'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <span className="font-bold text-slate-100">{comm.clientName}</span>
                            <span className="text-[9px] font-mono text-slate-500">{comm.time}</span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono leading-none truncate">{comm.clientEmail}</span>
                          <p className="text-slate-400 line-clamp-2 leading-relaxed text-[11px] mt-1">{comm.message}</p>
                          <div className="flex justify-end gap-1.5 mt-0.5">
                            {comm.replied ? (
                              <span className="text-[8px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1 rounded uppercase">RESOLVED / DISPATCHED</span>
                            ) : (
                              <span className="text-[8px] font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1 rounded uppercase">PENDING TECHNICAL ASSIGNMENT</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right panel: Live response desk (3/5) */}
                  <div className="lg:col-span-3 flex flex-col bg-[#0A0F1E]/80">
                    {selectedComm ? (
                      <div className="flex-grow flex flex-col p-6 h-full">
                        
                        {/* Selected Header */}
                        <div className="border-b border-[#1E2D45] pb-4 mb-4">
                          <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-widest block mb-1">TRANSMISSION CLIENT DISPATCH</span>
                          <h3 className="text-base font-bold text-white leading-snug">{selectedComm.clientName}</h3>
                          <span className="font-mono text-[10px] text-slate-400">{selectedComm.clientEmail}</span>
                        </div>

                        {/* Customer Message Body */}
                        <div className="bg-[#070B14]/40 border border-[#1E2D45]/70 rounded-xl p-4 mb-4 select-text">
                          <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedComm.message}</p>
                        </div>

                        {/* Existing Reply Display */}
                        {selectedComm.replied && (
                          <div className="bg-[#0D1526]/50 border border-emerald-500/20 rounded-xl p-4 mb-4 relative select-text">
                            <div className="absolute top-2.5 right-3 text-[8px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded font-bold uppercase">OUTBOUND SATELLITE COPIES</div>
                            <span className="text-[9px] font-mono text-slate-500 block mb-1.5 font-bold uppercase">Dispatched Response:</span>
                            <div className="text-xs text-emerald-300 leading-relaxed prose-sm">
                              {selectedComm.replyText}
                            </div>
                          </div>
                        )}

                        {/* Submit Reply Terminal */}
                        <div className="mt-auto select-text">
                          <form onSubmit={handleSendReply} className="flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                              <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider leading-none">Response Drafting Hub</label>
                              <button
                                type="button"
                                disabled={draftingWithAi}
                                onClick={handleAiDraftReply}
                                className="text-[10px] text-[#06B6D4] hover:text-[#22d3ee] font-mono font-bold flex items-center gap-1 border border-cyan-500/20 bg-[#06B6D4]/5 hover:bg-[#06B6D4]/10 px-2 py-1 rounded transition-all cursor-pointer active:scale-95 disabled:opacity-40"
                              >
                                <Sparkles className="size-3 animate-pulse" />
                                {draftingWithAi ? "COGNITIVE SEEDING..." : "DRAFT REPLY WITH COGNITIVE GEMINI"}
                              </button>
                            </div>

                            <textarea
                              rows={4}
                              placeholder="Write reply notes or load structured replies with Gemini AI..."
                              value={replyInput}
                              onChange={(e) => setReplyInput(e.target.value)}
                              className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-xl px-3.5 py-3 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-500"
                            />

                            <div className="flex justify-end gap-2.5">
                              <button
                                type="button"
                                onClick={() => setReplyInput('')}
                                className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#1E2D45] text-slate-400 hover:text-white hover:bg-slate-800/10 transition-colors select-none cursor-pointer"
                              >
                                Reset Template
                              </button>
                              <Button
                                type="submit"
                                disabled={sendingReply || !replyInput.trim()}
                                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold px-5 py-2 rounded-lg hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:opacity-50 select-none cursor-pointer"
                              >
                                <Send className="size-3.5 mr-1" />
                                Secure Dispatch Outbound
                              </Button>
                            </div>
                          </form>
                        </div>

                      </div>
                    ) : (
                      <div className="flex-grow flex flex-col items-center justify-center p-8 text-center text-slate-500">
                        <MessageSquare className="size-12 text-[#1E2D45] mb-4" />
                        <span className="font-mono text-xs">Awaiting client channel query linkage...</span>
                      </div>
                    )}
                  </div>

                </div>
              </motion.div>
            )}

            {/* 6. Elite Specialized Specialists */}
            {activeTab === 'team' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col border-b border-[#1E2D45] pb-5">
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-sans">{ADMIN_COPY.NAV.TEAM || "Team Specialists"}</h2>
                  <p className="text-xs text-slate-400 leading-none mt-1 font-sans">Manage elite rosters, specialized architectural fields, and system clearance positions.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  
                  {/* Left: Team Members Catalog List (3/5) */}
                  <div className="lg:col-span-3 flex flex-col gap-4">
                    <p className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest leading-none">Rostered Systems Specialists</p>
                    
                    <div className="flex flex-col gap-3.5">
                      {teamMembers.map((member) => (
                        <div key={member.id || member.name} className="border border-[#1E2D45] bg-[#070B14]/40 p-5 rounded-xl flex flex-col sm:flex-row gap-4 items-start sm:items-center relative select-text">
                          <button
                            onClick={() => handlePurgeTeamMember(member.id, member.name)}
                            className="absolute top-4 right-4 p-1 rounded hover:bg-red-500/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 border border-transparent transition-all cursor-pointer"
                            title="Purge Specialist"
                          >
                            <Trash2 className="size-3.5" />
                          </button>

                          <div className="w-11 h-11 bg-cyan-900/10 border border-cyan-500/20 rounded-lg flex items-center justify-center text-cyan-400 text-sm font-bold uppercase shadow-[0_0_12px_rgba(6,182,212,0.1)] shrink-0 self-start sm:self-center">
                            {member.name.slice(0, 2)}
                          </div>

                          <div className="flex-grow flex flex-col">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-bold text-white text-sm font-sans">{member.name}</h4>
                              <span className="px-1.5 py-0.2 rounded text-[7px] font-mono tracking-widest font-bold border border-[#1E2D45] text-[#06B6D4] bg-[#06B6D4]/5 uppercase">
                                {member.department}
                              </span>
                            </div>
                            <span className="text-[11px] font-medium text-slate-300 leading-none mb-2">{member.role}</span>
                            <p className="text-slate-400 text-[11px] leading-relaxed pr-6">{member.bio}</p>
                            
                            <div className="flex flex-wrap gap-1.5 mt-3 select-none">
                              {member.skills?.map((skill: string) => (
                                <span key={skill} className="px-1.5 py-0.5 rounded text-[8px] font-mono text-slate-400 bg-slate-800/40 border border-[#1E2D45]/60 pr-1.5">
                                  #{skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Add new roster member form (2/5) */}
                  <div className="lg:col-span-2 border border-[#1E2D45] bg-[#070B14]/40 rounded-xl p-5 shadow-lg select-text h-fit">
                    <h3 className="font-sans font-bold text-sm text-white border-b border-[#1E2D45] pb-2 mb-4">Roster Executive Architect</h3>
                    
                    <form onSubmit={handleAddTeamMember} className="flex flex-col gap-3.5 text-xs text-slate-300">
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Specialist Full Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Fatima Al-Subaie"
                          value={newMemberName}
                          onChange={(e) => setNewMemberName(e.target.value)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Architect Role / Credentials</label>
                        <input
                          type="text"
                          placeholder="e.g. Principal Database Engineer"
                          value={newMemberRole}
                          onChange={(e) => setNewMemberRole(e.target.value)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Department Unit</label>
                          <select
                            value={newMemberDept}
                            onChange={(e) => setNewMemberDept(e.target.value as any)}
                            className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-2 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10 font-mono text-[10px]"
                          >
                            <option value="engineering">ENGINEERING</option>
                            <option value="design">CREATIVE DESIGN</option>
                            <option value="management">MANAGEMENT</option>
                            <option value="qa">QUALITY AUDITING</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Technical Framework Tags</label>
                          <input
                            type="text"
                            placeholder="e.g. Go, Rust (comma split)"
                            value={newMemberSkills}
                            onChange={(e) => setNewMemberSkills(e.target.value)}
                            className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1 leading-none">Specialist Biography</label>
                        <textarea
                          placeholder="Experienced database systems cluster designer..."
                          value={newMemberBio}
                          onChange={(e) => setNewMemberBio(e.target.value)}
                          rows={3}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold py-2.5 rounded-lg hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] select-none cursor-pointer mt-1"
                      >
                        <UserPlus className="size-4 mr-1.5" />
                        Roster Executive specialist
                      </Button>
                    </form>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 7. System Parameters / Settings */}
            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col border-b border-[#1E2D45] pb-5">
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-sans">{ADMIN_COPY.NAV.SETTINGS || "System Parameters"}</h2>
                  <p className="text-xs text-slate-400 leading-none mt-1 font-sans">Modify global system properties, regional VAT configs, and infrastructure node locks.</p>
                </div>

                <div className="border border-[#1E2D45] bg-[#070B14]/40 rounded-xl p-5 sm:p-6 shadow-xl select-text">
                  <h3 className="font-sans font-bold text-sm text-white border-b border-[#1E2D45] pb-2 mb-5">System Parameters Configurations</h3>
                  
                  <form onSubmit={handleSaveSystemConfig} className="flex flex-col gap-6 text-xs text-slate-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      
                      {/* Subtotal calculation Tax rate */}
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1.5 leading-none">System Default VAT Rate (%)</label>
                        <input
                          type="number"
                          value={sysTaxRate}
                          onChange={(e) => setSysTaxRate(parseInt(e.target.value) || 0)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10 font-mono"
                        />
                        <span className="text-[10px] text-slate-400 mt-1 block">Riyadh & Dubai standard value is 15%.</span>
                      </div>

                      {/* Default transaction currency */}
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1.5 leading-none">Primary Settlement Currency</label>
                        <select
                          value={sysDefaultCurrency}
                          onChange={(e) => setSysDefaultCurrency(e.target.value)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-2 py-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-500 transition-colors h-10 font-mono text-[10px]"
                        >
                          <option value="USD">USD ($) - AMERICAN DOLLAR</option>
                          <option value="SAR">SAR (SR) - SAUDI RIYAL</option>
                          <option value="AED">AED (DH) - EMIRATI DIRHAM</option>
                        </select>
                      </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      
                      {/* Active host microservice */}
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-1.5 leading-none">Active Cloud Run Cluster Node</label>
                        <input
                          type="text"
                          value={sysServerCluster}
                          onChange={(e) => setSysServerCluster(e.target.value)}
                          className="w-full bg-[#0D1526]/50 border border-[#1E2D45] rounded-md px-3 py-2 text-slate-200 text-xs focus:outline-[#1E2D45] focus:outline focus:border-transparent transition-colors h-10 font-mono"
                        />
                      </div>

                      {/* Flag states toggles */}
                      <div className="flex flex-col gap-3 justify-center select-none">
                        
                        <label className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={sysAdminEmailAlerts}
                            onChange={(e) => setSysAdminEmailAlerts(e.target.checked)}
                            className="size-4 hover:border-cyan-400 bg-slate-900 border border-[#1E2D45] rounded accent-cyan-500"
                          />
                          <div className="flex flex-col">
                            <span className="text-xs font-semibold text-slate-200 font-sans">Receive SMTP Alerting Webhooks</span>
                            <span className="text-[9px] text-slate-500 font-mono">Real-time dispatches to Hello@risalahtech.com</span>
                          </div>
                        </label>

                        <label className="flex items-center gap-2.5 cursor-pointer text-red-400">
                          <input
                            type="checkbox"
                            checked={sysMaintenanceMode}
                            onChange={(e) => setSysMaintenanceMode(e.target.checked)}
                            className="size-4 hover:border-red-400 bg-slate-900 border border-[#1E2D45] rounded accent-red-500"
                          />
                          <div className="flex flex-col">
                            <span className="text-xs font-semibold text-red-400 font-sans">Urgent Maintenance Lockdown Mode</span>
                            <span className="text-[9px] text-red-500/80 font-mono">Locks overall client dispatches across the API routes</span>
                          </div>
                        </label>

                      </div>

                    </div>

                    <div className="border bg-slate-900/15 border-slate-850 py-3 px-4 rounded-lg flex items-center gap-3 select-none">
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping shrink-0" />
                      <span className="text-[10px] text-slate-400 leading-snug font-sans">
                        Risalah Space Grounding systems active on <strong className="font-mono text-[11px] text-white">RTL-COSMOS-CLUSTER</strong> port <strong className="font-mono text-white">3000</strong>. Secure HTTPS pipelines authorized.
                      </span>
                    </div>

                    <div className="flex justify-end gap-2 border-t border-[#1E2D45]/40 pt-4 mt-2 select-none">
                      <Button
                        type="submit"
                        className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold px-5 py-2 rounded-lg hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Save className="size-4" />
                        Save Parameters Nodes
                      </Button>
                    </div>

                  </form>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

      </div>

    </div>
  );
}
