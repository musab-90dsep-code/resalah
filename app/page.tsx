// app/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { 
  Terminal, 
  Shield, 
  Cpu, 
  ArrowRight, 
  Activity, 
  Sparkles, 
  Database,
  Users,
  Send,
  Loader2,
  CheckCircle2,
  ChevronRight,
  Lock,
  MessageSquare,
  Globe,
  Smartphone,
  Cloud,
  Code,
  UserCheck,
  Server,
  Star,
  HelpCircle,
  Quote,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { PUBLIC_COPY } from '@/lib/copy';
import { toast } from 'sonner';

interface SavedConsultation {
  id: string;
  name: string;
  email: string;
  company: string;
  budget: string;
  desc: string;
  timestamp: string;
  hash: string;
}

export default function HomePage() {
  // Budget options list
  const budgetOptions = [
    '$10k - $25k USD',
    '$25k - $50k USD',
    '$50k - $100k USD',
    '$100k+ USD'
  ];

  // Contact Form States
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '$25k - $50k USD',
    desc: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<{ hash: string; specId: string } | null>(null);
  const [savedDispatches, setSavedDispatches] = useState<SavedConsultation[]>([]);

  // Telemetry metric active states
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const selectBudget = (opt: string) => {
    setFormData(prev => ({ ...prev, budget: opt }));
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.desc) {
      toast.error('Please fulfill name, workspace email, and system specifications.');
      return;
    }

    setSubmitting(true);
    setSuccessData(null);

    // Snap mock system load duration (800ms) with direct loading spinner
    await new Promise(resolve => setTimeout(resolve, 800));

    const secureHash = '0x' + Array.from({ length: 32 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('').toUpperCase();

    const specId = 'RTL-S' + Math.floor(100000 + Math.random() * 900000);

    const newSaved: SavedConsultation = {
      id: specId,
      name: formData.name,
      email: formData.email,
      company: formData.company || 'Autonomous Enterprise',
      budget: formData.budget,
      desc: formData.desc,
      timestamp: new Date().toLocaleString(),
      hash: secureHash
    };

    const updatedList = [newSaved, ...savedDispatches];
    setSavedDispatches(updatedList);

    setSuccessData({ hash: secureHash, specId });
    setSubmitting(false);
    setFormData({
      name: '',
      email: '',
      company: '',
      budget: '$25k - $50k USD',
      desc: ''
    });

    toast.success('Specifications secure dispatch broadcasted!');
  };

  const clearDispatches = () => {
    setSavedDispatches([]);
    toast.success('Telemetry dispatch logs cleared.');
  };

  return (
    <div className="relative min-h-screen bg-[#0A0F1E] flex flex-col overflow-hidden text-slate-100">
      {/* Dynamic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E2D45_1px,transparent_1px),linear-gradient(to_bottom,#1E2D45_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />

      {/* Background radial soft cyan and blue neon blobs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#06B6D4]/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-[#3B82F6]/5 rounded-full filter blur-[180px] pointer-events-none" />

      {/* Navigation */}
      <Navbar />

      {/* Base Home Shell */}
      <main className="flex-grow pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-10">

        {/* SECTION 1: HERO CONTAINER */}
        <section id="hero" className="flex flex-col items-center justify-center pt-8 pb-16 xl:pt-16 xl:pb-24">
          {/* Animated Tech / Cyber Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/5 text-xs font-mono tracking-wider text-[#06B6D4] mb-8 shadow-[0_0_15px_rgba(6,182,212,0.15)] pointer-events-none select-none"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#06B6D4] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#06B6D4]"></span>
            </span>
            {PUBLIC_COPY.HERO.SEC_BADGE}
          </motion.div>

          {/* Heading Content */}
          <div className="text-center max-w-4xl flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-sans font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.08] mb-6"
            >
              {PUBLIC_COPY.HERO.TITLE_WHITE}{' '}
              <span className="block mt-2 sm:inline sm:mt-0 bg-gradient-to-r from-[#06B6D4] via-[#14B8A6] to-[#3B82F6] bg-clip-text text-transparent drop-shadow-sm">
                {PUBLIC_COPY.HERO.TITLE_CYAN}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-slate-300 text-base sm:text-xl max-w-2xl leading-relaxed mb-10 text-center"
            >
              {PUBLIC_COPY.HERO.DESC}
            </motion.p>

            {/* Micro Terminal Command Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="w-full max-w-2xl border border-[#1E2D45] bg-[#0A0F1E]/60 rounded-xl p-4 font-mono text-[11px] text-slate-400 mb-12 text-left relative overflow-hidden backdrop-blur-sm shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#06B6D4]/40 via-[#3B82F6]/10 to-transparent" />
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-[#1E2D45]/40 text-[10px] text-slate-500">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-red-500/20" />
                  <span className="size-2.5 rounded-full bg-yellow-500/20" />
                  <span className="size-2.5 rounded-full bg-green-500/20" />
                </div>
                <span>SSLv3_SECURE_ROUTER_NODE // RISALAH-CORE</span>
              </div>
              <p className="text-emerald-400 flex items-center gap-2">
                <span className="text-slate-500">$</span> fetch --network-status risalah.techlabs
              </p>
              <p className="text-slate-300 ml-3 mt-1">✓ Connection latency: 14ms // Network: Active</p>
              <p className="text-slate-300 ml-3">✓ Ledger sync: Block #12908-OK</p>
              <p className="text-slate-300 ml-3">✓ Public cryptokey verified: SHAd256-RTLAB_SYSTEM_ROOT</p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md"
            >
              <Link href="/auth/login" className="w-full sm:w-auto">
                <Button className="w-full bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] text-[#0A0F1E] font-bold text-sm h-12 px-8 rounded-lg shadow-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.45)] transition-all duration-300 gap-2 cursor-pointer focus:ring-2 focus:ring-[#06B6D4]">
                  {PUBLIC_COPY.HERO.CTA_PORTAL}
                  <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a href="#contact" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full border-[#1E2D45] bg-[#0D1526]/50 hover:bg-[#1E2D45]/60 hover:border-[#06B6D4]/40 text-white font-semibold text-sm h-12 px-8 rounded-lg transition-all cursor-pointer">
                  {PUBLIC_COPY.HERO.CTA_SPEAK}
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: STATS/TELEMETRY SECTION */}
        <section id="stats" className="py-16 border-t border-[#1E2D45]/40">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-sans font-bold text-xs uppercase tracking-widest text-[#06B6D4] mb-3">SYSTEM TELEMETRY AUDITS</h2>
            <p className="font-sans font-extrabold text-2xl sm:text-4xl text-white">Continuous High-Performance Operations</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mx-auto">
            {PUBLIC_COPY.STATS.ITEMS.map((item, idx) => {
              // Map icons dynamically
              const icons = [
                <Activity key="it1" className="size-5 text-[#06B6D4]" />,
                <Sparkles key="it2" className="size-5 text-[#06B6D4]" />,
                <Database key="it3" className="size-5 text-[#06B6D4]" />,
                <Users key="it4" className="size-5 text-[#06B6D4]" />
              ];

              const isHovered = hoveredStat === idx;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => setHoveredStat(idx)}
                  onMouseLeave={() => setHoveredStat(null)}
                  className="p-6 h-44 rounded-xl border border-[#1E2D45] bg-[#0D1526]/40 backdrop-blur-sm relative overflow-hidden flex flex-col justify-between hover:border-[#06B6D4]/40 transition-all duration-300"
                >
                  {/* Glowing micro line on top if hovered */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] transition-all duration-300 ${isHovered ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-75'}`} />

                  {/* Icon & Label info */}
                  <div className="flex items-start justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[#06B6D4]/5 border border-[#06B6D4]/15 flex items-center justify-center">
                      {icons[idx]}
                    </div>
                    {idx === 0 && (
                      <span className="font-mono text-[9px] text-[#06B6D4] bg-[#06B6D4]/5 px-2 py-0.5 rounded border border-[#06B6D4]/15 uppercase tracking-wide flex items-center gap-1">
                        <span className="size-1.5 rounded-full bg-green-400 animate-pulse" />
                        Live Ping
                      </span>
                    )}
                  </div>

                  {/* Main Value */}
                  <div className="mt-4">
                    <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-none mb-1">
                      {item.value}
                    </h3>
                    <p className="font-sans text-xs text-slate-400 font-medium tracking-wide">
                      {item.label}
                    </p>
                  </div>

                  {/* Subtle corner detail */}
                  <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-700 select-none">
                    [SEC-N{idx + 1}]
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* SECTION: SERVICES */}
        <section id="services" className="py-20 border-t border-[#1E2D45]/40 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans font-bold text-xs uppercase tracking-widest text-[#06B6D4] mb-3"
            >
              {PUBLIC_COPY.SERVICES.TITLE}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans font-extrabold text-2xl sm:text-4xl text-white tracking-tight"
            >
              {PUBLIC_COPY.SERVICES.SUBTITLE}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl mx-auto">
            {PUBLIC_COPY.SERVICES.ITEMS.map((srv, idx) => {
              const isHovered = hoveredService === idx;
              
              const matchIcon = () => {
                switch(srv.icon) {
                  case 'Globe': return <Globe className="size-6 text-[#06B6D4]" />;
                  case 'Smartphone': return <Smartphone className="size-6 text-[#06B6D4]" />;
                  case 'Cpu': return <Cpu className="size-6 text-[#06B6D4]" />;
                  case 'Cloud': return <Cloud className="size-6 text-[#06B6D4]" />;
                  default: return <Code className="size-6 text-[#06B6D4]" />;
                }
              };

              return (
                <motion.div
                  key={srv.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => setHoveredService(idx)}
                  onMouseLeave={() => setHoveredService(null)}
                  className="p-8 rounded-2xl border border-[#1E2D45] bg-[#0D1526]/30 backdrop-blur-sm hover:bg-[#0D1526]/50 hover:border-[#06B6D4]/40 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between min-h-[220px]"
                >
                  {/* Subtle inner card background glow */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#06B6D4]/0 to-[#06B6D4]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/5 border border-[#06B6D4]/20 flex items-center justify-center mb-6 group-hover:border-[#06B6D4]/40 group-hover:bg-[#06B6D4]/10 transition-all duration-300">
                      {matchIcon()}
                    </div>
                    <h3 className="font-sans font-bold text-xl text-white mb-3 group-hover:text-[#06B6D4] transition-colors duration-300">
                      {srv.title}
                    </h3>
                    <p className="font-sans text-sm text-slate-400 leading-relaxed max-w-xl">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-mono text-[#06B6D4] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>SPECIFICATION ENFORCED</span>
                    <ChevronRight className="size-3" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* SECTION: PORTFOLIO */}
        <section id="portfolio" className="py-20 border-t border-[#1E2D45]/40 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans font-bold text-xs uppercase tracking-widest text-[#06B6D4] mb-3"
            >
              {PUBLIC_COPY.PORTFOLIO.TITLE}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans font-extrabold text-2xl sm:text-4xl text-white tracking-tight"
            >
              {PUBLIC_COPY.PORTFOLIO.SUBTITLE}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl mx-auto">
            {PUBLIC_COPY.PORTFOLIO.ITEMS.map((project, idx) => {
              const isHovered = hoveredProject === idx;

              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  onMouseEnter={() => setHoveredProject(idx)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="rounded-2xl border border-[#1E2D45] bg-[#0D1526]/20 backdrop-blur-sm overflow-hidden hover:border-[#06B6D4]/30 hover:shadow-[0_10px_30px_rgba(6,182,212,0.1)] transition-all duration-300 group flex flex-col h-full"
                >
                  {/* Photo Frame Container */}
                  <div className="h-48 overflow-hidden relative bg-[#0D1526]">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] via-transparent to-transparent opacity-90" />
                    <div className="absolute top-4 left-4 bg-[#0A0F1E]/90 border border-[#1E2D45] px-2.5 py-1 rounded text-[10px] font-mono font-bold text-[#06B6D4] tracking-wide uppercase">
                      {project.category}
                    </div>
                  </div>

                  {/* Context Info Box */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="font-sans font-bold text-lg text-white mb-2 group-hover:text-[#06B6D4] transition-colors">
                        {project.title}
                      </h3>
                      <p className="font-sans text-xs text-slate-400 leading-relaxed mb-6">
                        {project.desc}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {project.tech.map((t) => (
                          <span 
                            key={t}
                            className="font-mono text-[9px] bg-[#0A0F1E] border border-[#1E2D45] text-slate-400 px-2 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* SECTION: TEAM */}
        <section id="team" className="py-20 border-t border-[#1E2D45]/40 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans font-bold text-xs uppercase tracking-widest text-[#06B6D4] mb-3"
            >
              {PUBLIC_COPY.TEAM.TITLE}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans font-extrabold text-2xl sm:text-4xl text-white tracking-tight mb-4"
            >
              {PUBLIC_COPY.TEAM.SUBTITLE}
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-sans text-sm text-slate-400 leading-relaxed max-w-xl mx-auto"
            >
              {PUBLIC_COPY.TEAM.BIO_SEC}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mx-auto">
            {[
              {
                role: 'Systems & Infrastructure Lead',
                desc: 'Constructs highly resilient distributed architectures & database mesh networks.',
                indicator: 'SYS-ARCH',
                icon: <Server className="size-5 text-[#06B6D4]" />
              },
              {
                role: 'Frontend Engineering Director',
                desc: 'Specializes in reactive client-side systems & premium high-density user experiences.',
                indicator: 'UX-ENGINE',
                icon: <Code className="size-5 text-[#06B6D4]" />
              },
              {
                role: 'Information Security Principal',
                desc: 'Validates strict sovereign compliance, Zero-knowledge handshakes, & encryption routines.',
                indicator: 'SEC-COMP',
                icon: <Lock className="size-5 text-[#06B6D4]" />
              },
              {
                role: 'Artificial Intelligence Architect',
                desc: 'Trains, optimizes, & connects autonomous generative intelligence workflows.',
                indicator: 'COG-AI',
                icon: <Cpu className="size-5 text-[#06B6D4]" />
              }
            ].map((lead, idx) => (
              <motion.div
                key={lead.role}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-xl border border-[#1E2D45] bg-[#0D1526]/30 backdrop-blur-sm relative overflow-hidden group hover:border-[#06B6D4]/30 transition-all duration-300 flex flex-col justify-between h-48"
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-[#06B6D4]/5 border border-[#06B6D4]/15 flex items-center justify-center">
                    {lead.icon}
                  </div>
                  <span className="font-mono text-[9px] text-[#06B6D4] bg-[#06B6D4]/5 border border-[#06B6D4]/15 px-1.5 py-0.5 rounded tracking-wider font-bold">
                    {lead.indicator}
                  </span>
                </div>

                <div className="mt-4">
                  <h4 className="font-sans font-bold text-sm text-white mb-1.5 group-hover:text-[#06B6D4] transition-colors">
                    {lead.role}
                  </h4>
                  <p className="font-sans text-[11px] text-slate-400 leading-normal">
                    {lead.desc}
                  </p>
                </div>

                <div className="absolute right-0 bottom-0 w-8 h-8 bg-[#06B6D4]/5 rounded-tl-xl scale-0 group-hover:scale-100 transition-transform duration-300 flex items-center justify-center">
                  <ChevronRight className="size-3.5 text-[#06B6D4]" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION: TESTIMONIALS */}
        <section id="testimonials" className="py-20 border-t border-[#1E2D45]/40 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#06B6D4]/20 bg-[#06B6D4]/5 text-[10px] font-mono tracking-widest text-[#06B6D4] mb-3 uppercase font-semibold"
            >
              VERIFIED DELIVERIES
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans font-extrabold text-2xl sm:text-4xl text-white tracking-tight mb-4"
            >
              Sponsor Endorsements
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-sans text-sm text-slate-400 leading-relaxed max-w-xl mx-auto"
            >
              Direct technical reviews and feedback from enterprise sponsors, technology directors, and project managers across the GCC region.
            </motion.p>
          </div>

          {/* Interactive Split Screen Testimonial Frame */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-6xl mx-auto items-stretch">
            {/* Left Sponsor Panel Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
              {[
                {
                  name: "Eng. Al-Balawi",
                  role: "Chief Technology Officer",
                  company: "Riyadh Trading Hub",
                  logo: "RTLM Partners"
                },
                {
                  name: "Eng. Fatima Al-Ahmadi",
                  role: "VP of System Ecosystems",
                  company: "BaqalaPay",
                  logo: "BaqalaPOS"
                },
                {
                  name: "Dr. Tariq Al-Suwaidi",
                  role: "Digital Infrastructure Lead",
                  company: "EHR Healthcare Orchestrator",
                  logo: "EHR Secure"
                }
              ].map((sponsor, idx) => {
                const isActive = activeTestimonial === idx;
                return (
                  <button
                    key={sponsor.name}
                    type="button"
                    onClick={() => setActiveTestimonial(idx)}
                    className={`w-full p-4 text-left rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                      isActive 
                        ? 'bg-[#0D1526]/60 border-[#06B6D4] shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                        : 'bg-[#0D1526]/20 border-[#1E2D45] hover:border-[#1E2D45]/80 hover:bg-[#0D1526]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                        isActive ? 'bg-[#06B6D4] text-[#0A0F1E]' : 'bg-[#1E2D45]/50 text-[#06B6D4]'
                      }`}>
                        {sponsor.name.split(' ')[1]?.[0] || 'E'}
                      </div>
                      <div className="min-w-0">
                        <h4 className={`font-sans text-xs font-bold leading-none mb-1 transition-colors ${
                          isActive ? 'text-[#06B6D4]' : 'text-white'
                        }`}>
                          {sponsor.name}
                        </h4>
                        <p className="font-sans text-[10px] text-slate-400 truncate leading-none">
                          {sponsor.role} &mdash; {sponsor.company}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[9px] bg-[#0A0F1E] border border-[#1E2D45] text-slate-500 px-2 py-1 rounded tracking-wide leading-none group-hover:text-slate-300 transition-colors">
                      {sponsor.logo}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Display Testimonial Card */}
            <div className="lg:col-span-7 flex">
              <div className="w-full border border-[#1E2D45] bg-[#0D1526]/40 rounded-2xl p-6 sm:p-8 relative flex flex-col justify-between overflow-hidden backdrop-blur-sm min-h-[280px]">
                {/* Visual quote accent mark */}
                <div className="absolute right-6 top-6 opacity-[0.03] text-[#06B6D4] pointer-events-none select-none">
                  <Quote className="size-36 rotate-180" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col h-full justify-between"
                  >
                    <div>
                      {/* Quote star rating feedback */}
                      <div className="flex items-center gap-1 mb-5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="size-3.5 fill-[#06B6D4] text-[#06B6D4] drop-shadow-[0_0_5px_rgba(6,182,212,0.4)]" />
                        ))}
                        <span className="font-mono text-[9px] text-[#06B6D4] bg-[#06B6D4]/5 border border-[#06B6D4]/15 px-1.5 py-0.5 rounded ml-2 uppercase tracking-wide">
                          VERIFIED OUTCOME
                        </span>
                      </div>

                      {/* Actual Quote content */}
                      <p className="font-sans text-sm sm:text-base italic text-slate-200 leading-relaxed font-medium mb-6 relative">
                        &ldquo;{
                          activeTestimonial === 0 
                            ? "Risalah TechLabs engineered our ERP ledger core integration with absolute structural stability and zero-data-loss warranties. They represent the apex standard for elite software engineering partners in Riyadh."
                            : activeTestimonial === 1
                            ? "Our real-time POS liquidity node is an absolute masterpiece of engineering. Risalah TechLabs navigated all financial security parameters while providing our 15,000+ merchants with an incredibly stable client ledger experience."
                            : "We contracted Risalah TechLabs to secure our compliance records router. The results were flawless. Sub-second index searches paired with custom telemetry analytics that satisfied all local regulatory mandates on sovereign databases."
                        }&rdquo;
                      </p>
                    </div>

                    <div className="border-t border-[#1E2D45]/40 pt-4 mt-auto flex items-center justify-between">
                      <div>
                        <h4 className="font-sans text-xs font-bold text-[#06B6D4]">
                          {activeTestimonial === 0 ? "Eng. Al-Balawi" : activeTestimonial === 1 ? "Eng. Fatima Al-Ahmadi" : "Dr. Tariq Al-Suwaidi"}
                        </h4>
                        <p className="font-sans text-[10px] text-slate-400 mt-0.5">
                          {activeTestimonial === 0 
                            ? "Chief Technology Officer // Riyadh Trading Hub" 
                            : activeTestimonial === 1
                            ? "VP of System Ecosystems // BaqalaPay"
                            : "Digital Infrastructure Lead // EHR Healthcare"}
                        </p>
                      </div>

                      {/* Switch manual page arrows */}
                      <div className="flex items-center gap-1.5 font-mono text-xs select-none">
                        <button
                          type="button"
                          onClick={() => setActiveTestimonial(prev => (prev - 1 + 3) % 3)}
                          className="size-7 rounded-lg border border-[#1E2D45] hover:border-slate-500 bg-[#0A0F1E] flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                        >
                          &larr;
                        </button>
                        <span className="text-slate-500 font-bold px-1">0{activeTestimonial + 1} / 03</span>
                        <button
                          type="button"
                          onClick={() => setActiveTestimonial(prev => (prev + 1) % 3)}
                          className="size-7 rounded-lg border border-[#1E2D45] hover:border-slate-500 bg-[#0A0F1E] flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                        >
                          &rarr;
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: FAQ */}
        <section id="faq" className="py-20 border-t border-[#1E2D45]/40 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#06B6D4]/20 bg-[#06B6D4]/5 text-[10px] font-mono tracking-widest text-[#06B6D4] mb-3 uppercase font-semibold"
            >
              SYSTEM SPECIFICATIONS
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans font-extrabold text-2xl sm:text-4xl text-white tracking-tight mb-4"
            >
              Frequently Queried Specs
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-sans text-sm text-slate-400 leading-relaxed max-w-xl mx-auto"
            >
              Technical answers regarding distributed database hosting, zero-trust configurations, and post-delivery SLA tracks.
            </motion.p>
          </div>

          <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
            {[
              {
                id: 0,
                q: "How do you align software engineering with regional Sovereign Cloud compliance?",
                a: "We deploy database instances using approved cloud providers and native GCC cloud solutions (such as national Saudi or UAE node configurations) to guarantee all personally identifiable data remains strictly inside country limits. Every data query respects NDMO, SAMA, CITC compliance blueprints, and user access permission ranks."
              },
              {
                id: 1,
                q: "What is your custom software design and typography philosophy?",
                a: "We do not believe in boring or repetitive code. We select elegant typographic pairings (like Inter paired with Space Grotesk display fonts), build custom high-contrast styling variables, and animate transitions with purposeful ease. All of our modules are built using type-safe TypeScript to catch issues at compile-time instead of runtime."
              },
              {
                id: 2,
                q: "Are we able to migrate old legacy ERP database architectures?",
                a: "Yes. Our systems specialists carry extensive experience migrating historical records databases from outdated Oracle or Microsoft legacy setups onto modern cloud-native meshes (PostgreSQL, Firestore, or Kafka stream nodes) with minimal downtime and maximum validation auditing."
              },
              {
                id: 3,
                q: "What technical support and SLA parameters are provided after launch?",
                a: "Each delivered specification codebase is fully documented and includes initial server configuration tracking scripts. We offer various monthly engineering support SLAs to provide 24/7 technical surveillance, regular security audits, custom module upgrades, and operational health optimizations."
              }
            ].map((faq) => {
              const isActive = activeFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`border rounded-xl transition-all duration-350 overflow-hidden ${
                    isActive 
                      ? 'bg-[#0D1526]/55 border-[#06B6D4]/60 shadow-[0_4px_25px_rgba(6,182,212,0.05)]' 
                      : 'bg-[#0D1526]/20 border-[#1E2D45] hover:border-[#1E2D45]/80 hover:bg-[#0D1526]/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isActive ? null : faq.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className={`size-4 shrink-0 transition-colors ${
                        isActive ? 'text-[#06B6D4]' : 'text-slate-400'
                      }`} />
                      <span className={`font-sans font-bold text-xs sm:text-sm transition-colors ${
                        isActive ? 'text-white' : 'text-slate-300'
                      }`}>
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown className={`size-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isActive ? 'rotate-180 text-[#06B6D4]' : ''
                    }`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-[#1E2D45]/15 font-sans pl-12">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: CONTACT COMMAND CONSOLE FORM */}
        <section id="contact" className="py-16 border-t border-[#1E2D45]/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-6xl mx-auto">
            
            {/* Left Metadata Briefing Column */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#06B6D4] mb-3 uppercase tracking-widest font-bold">
                  <Terminal className="size-4" />
                  CONSULTATION PORTAL
                </div>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
                  {PUBLIC_COPY.CONTACT.TITLE}
                </h2>
                <p className="font-sans text-sm text-slate-400 leading-relaxed mb-6">
                  {PUBLIC_COPY.CONTACT.SUBTITLE}
                </p>

                {/* Headquarters Info Details */}
                <div className="space-y-4 mt-8 border-l-2 border-[#1E2D45] pl-4">
                  <div>
                    <h5 className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Headquarters</h5>
                    <p className="font-sans text-xs text-slate-300 font-medium">{PUBLIC_COPY.CONTACT.INFO.HEADQUARTERS}</p>
                    <p className="font-sans text-[11px] text-slate-400 leading-normal mt-0.5">{PUBLIC_COPY.CONTACT.INFO.ADDRESS}</p>
                  </div>
                  <div>
                    <h5 className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">GCC Node Branch</h5>
                    <p className="font-sans text-[11px] text-slate-400 leading-normal">{PUBLIC_COPY.CONTACT.INFO.DUBAI}</p>
                  </div>
                  <div>
                    <h5 className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Secure Routing Email</h5>
                    <a href={`mailto:${PUBLIC_COPY.CONTACT.INFO.EMAIL}`} className="font-mono text-xs text-[#06B6D4] hover:text-[#06B6D4]/85 underline inline-block mt-0.5">
                      {PUBLIC_COPY.CONTACT.INFO.EMAIL}
                    </a>
                  </div>
                </div>
              </div>

              {/* Security Shield Icon Footer */}
              <div className="hidden lg:flex items-center gap-3 bg-[#0D1526]/40 p-3.5 rounded-lg border border-[#1E2D45]/60 mt-8">
                <Lock className="size-5 text-emerald-400" />
                <p className="font-mono text-[10px] text-slate-400 leading-normal">
                  Encryption Handshake: Secure socket channel is guarded under regional Sovereign Cloud compliance modules.
                </p>
              </div>
            </div>

            {/* Right Interactive Form Terminal Column */}
            <div className="lg:col-span-8">
              <div className="border border-[#1E2D45] bg-[#0D1526]/50 rounded-2xl p-6 sm:p-8 relative overflow-hidden backdrop-blur-sm shadow-[0_15px_50px_rgba(0,0,0,0.5)]">
                {/* Header glow overlay */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent opacity-60" />

                <AnimatePresence mode="wait">
                  {!successData ? (
                    <motion.form 
                      key="consultation-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleContactSubmit}
                      className="space-y-6"
                    >
                      {/* Grid for Name & Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label htmlFor="name-input" className="font-sans text-xs font-semibold text-slate-300">
                            {PUBLIC_COPY.CONTACT.FORM.NAME} <span className="text-[#06B6D4]">*</span>
                          </label>
                          <input
                            id="name-input"
                            type="text"
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            disabled={submitting}
                            placeholder="e.g. Musab Sharif"
                            className="w-full text-xs font-sans bg-[#0A0F1E] border border-[#1E2D45] rounded-lg px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#06B6D4] transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="email-input" className="font-sans text-xs font-semibold text-slate-300">
                            {PUBLIC_COPY.CONTACT.FORM.EMAIL} <span className="text-[#06B6D4]">*</span>
                          </label>
                          <input
                            id="email-input"
                            type="email"
                            required
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            disabled={submitting}
                            placeholder="e.g. workspace@client.com"
                            className="w-full text-xs font-sans bg-[#0A0F1E] border border-[#1E2D45] rounded-lg px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#06B6D4] transition-all"
                          />
                        </div>
                      </div>

                      {/* Company / Organisation Input */}
                      <div className="space-y-1.5">
                        <label htmlFor="company-input" className="font-sans text-xs font-semibold text-slate-300">
                          {PUBLIC_COPY.CONTACT.FORM.COMPANY}
                        </label>
                        <input
                          id="company-input"
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          disabled={submitting}
                          placeholder="e.g. Saudi Aramco / Enterprise Edge"
                          className="w-full text-xs font-sans bg-[#0A0F1E] border border-[#1E2D45] rounded-lg px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#06B6D4] transition-all"
                        />
                      </div>

                      {/* Interactive Budget Tabs Selection */}
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs font-semibold text-slate-300">
                          {PUBLIC_COPY.CONTACT.FORM.EST_BUDGET}
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {budgetOptions.map(opt => {
                            const isSelected = formData.budget === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                disabled={submitting}
                                onClick={() => selectBudget(opt)}
                                className={`px-2.5 py-2.5 rounded-lg border text-[11px] font-semibold tracking-wide font-sans transition-all text-center cursor-pointer ${
                                  isSelected 
                                    ? 'bg-[#06B6D4]/10 border-[#06B6D4] text-[#06B6D4] shadow-[0_0_12px_rgba(6,182,212,0.15)]' 
                                    : 'bg-[#0A0F1E] border-[#1E2D45] text-slate-400 hover:text-white hover:border-slate-700'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* System Specifications Textarea */}
                      <div className="space-y-1.5">
                        <label htmlFor="spec-desc-textarea" className="font-sans text-xs font-semibold text-slate-300">
                          {PUBLIC_COPY.CONTACT.FORM.DESC} <span className="text-[#06B6D4]">*</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-3.5 font-mono text-xs text-[#06B6D4]/55 select-none font-bold">
                            $
                          </span>
                          <textarea
                            id="spec-desc-textarea"
                            required
                            name="desc"
                            value={formData.desc}
                            onChange={handleInputChange}
                            disabled={submitting}
                            rows={4}
                            placeholder="Draft your system architecture specifications, required modules, or security goals..."
                            className="w-full text-xs font-mono bg-[#0A0F1E] border border-[#1E2D45] rounded-lg pl-7 pr-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#06B6D4] transition-all leading-relaxed resize-none"
                          />
                        </div>
                      </div>

                      {/* Transmit Button with Pending States */}
                      <Button
                        id="submit-contact-form"
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] text-[#0A0F1E] font-bold text-xs h-12 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-85"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="animate-spin size-4 shrink-0" />
                            <span>Dispatching Specifications...</span>
                          </>
                        ) : (
                          <>
                            <Send className="size-4 shrink-0" />
                            <span>{PUBLIC_COPY.CONTACT.FORM.SUBMIT}</span>
                          </>
                        )}
                      </Button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="dispatch-success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-6 flex flex-col items-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#06B6D4]/5 border border-[#06B6D4]/30 flex items-center justify-center mb-6">
                        <CheckCircle2 className="size-8 text-[#06B6D4]" />
                      </div>
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-3">Transmission Successfully Certified</h3>
                      <p className="font-sans text-xs text-slate-300 max-w-lg mx-auto leading-relaxed mb-8">
                        {PUBLIC_COPY.CONTACT.FORM.SUCCESS}
                      </p>

                      {/* Output Log Receipt Frame */}
                      <div className="w-full max-w-xl bg-slate-950/80 rounded-xl border border-[#1E2D45] p-5 font-mono text-[11px] text-slate-400 text-left mb-8 relative">
                        <div className="absolute top-2 right-3 font-semibold text-[#06B6D4] bg-[#06B6D4]/5 border border-[#06B6D4]/15 px-2 py-0.5 rounded text-[9px]">
                          SEC_CERTIFIED
                        </div>
                        <p className="text-slate-500 border-b border-[#1E2D45]/40 pb-2 mb-2 font-bold uppercase tracking-wider text-[10px]">DISPATCH METADATA JOURNAL</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 leading-relaxed">
                          <p><span className="text-slate-500">SPECIFICATION ID:</span> <span className="text-[#06B6D4] font-bold">{successData.specId}</span></p>
                          <p><span className="text-slate-500">SIGNATURE HASH:</span> <span className="text-slate-200 select-all font-bold text-[10.5px]">{successData.hash.slice(0, 15)}...</span></p>
                          <p><span className="text-slate-500">SECURITY DOMAIN:</span> <span className="text-slate-300">SSL_v3 TLS Session</span></p>
                          <p><span className="text-slate-500">ROUTING TIMESTAMP:</span> <span className="text-slate-300">{new Date().toLocaleTimeString()}</span></p>
                        </div>
                      </div>

                      <Button
                        id="start-new-dispatch"
                        type="button"
                        onClick={() => setSuccessData(null)}
                        variant="outline"
                        className="border-[#1E2D45] bg-[#0D1526]/50 hover:bg-[#1E2D45]/60 text-white font-semibold text-xs h-10 px-6 rounded-lg transition-all cursor-pointer"
                      >
                        Transmit New Dispatch
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

          {/* Persistent Local Workspace Log View */}
          {savedDispatches.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-16 w-full max-w-6xl mx-auto border border-[#1E2D45]/60 bg-[#0D1526]/25 rounded-2xl p-6 relative"
            >
              <div className="flex items-center justify-between border-b border-[#1E2D45]/40 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Database className="size-4 text-[#06B6D4]" />
                  <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">WORKSPACE DISPATCH LEDGER</h4>
                </div>
                <button
                  onClick={clearDispatches}
                  className="font-mono text-[10px] text-red-400 hover:text-red-300 bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded cursor-pointer leading-none transition-all"
                >
                  Purge Logs
                </button>
              </div>

              <div className="space-y-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {savedDispatches.map((disp, i) => (
                  <div key={disp.id} className="p-4 rounded-lg bg-slate-950/60 border border-[#1E2D45]/45 hover:border-[#06B6D4]/25 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#06B6D4] bg-[#06B6D4]/5 border border-[#06B6D4]/15 px-1.5 py-0.5 rounded">
                          {disp.id}
                        </span>
                        <span className="font-sans text-xs font-bold text-slate-300">
                          {disp.company} &mdash; {disp.name}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-500">
                        {disp.timestamp}
                      </span>
                    </div>
                    <p className="font-mono text-[10.5px] text-slate-400 line-clamp-2 leading-normal mb-1 bg-slate-900/40 p-1.5 rounded">
                      <span className="text-slate-600">$ specs_output // </span> {disp.desc}
                    </p>
                    <div className="flex items-center gap-2 justify-between mt-2 pt-1 border-t border-[#1E2D45]/20 font-mono text-[9px] text-slate-500">
                      <span>BUDGET: {disp.budget}</span>
                      <span className="truncate max-w-xs bg-slate-900 px-1 py-0.5 rounded text-slate-400 select-all font-bold">SHA: {disp.hash}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
