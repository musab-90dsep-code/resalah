'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Send, Terminal, ShieldAlert, Sparkles, User, Cpu } from 'lucide-react';
import { DASHBOARD_COPY } from '@/lib/copy';
import { motion } from 'motion/react';
import { toast } from 'sonner';

export default function MessagesPage() {
  const { user, profile } = useAuth();
  
  // Direct communications messages initial sync
  const [communicationsMessages, setCommunicationsMessages] = useState<any[]>([
    { id: 'msg-1', sender: 'Faisal (Lead Architect)', content: 'Faisal here, Lead Systems Engineer. I have updated the relational models for the Alinma Integration project. Could you review our current milestone statements before we start scripting?', time: '2 days ago', isAi: false },
    { id: 'msg-2', sender: 'You', content: 'Understood. Is the security hashing complying with our SHA-256 target guidelines?', time: '1 day ago', isAi: false },
    { id: 'msg-3', sender: 'Faisal (Lead Architect)', content: 'Absolutely, we\'ve audited all cryptographical routines and they are locked in. Let me know when you approve the budget allocation ledger!', time: '12 hours ago', isAi: false },
  ]);
  const [commInput, setCommInput] = useState('');
  const [commLoading, setCommLoading] = useState(false);

  const handleSendCommMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commInput.trim()) return;

    const userMsg = commInput;
    setCommunicationsMessages(prev => [...prev, { id: 'msg-user-' + Date.now(), sender: 'You', content: userMsg, time: 'Now', isAi: false }]);
    setCommInput('');
    setCommLoading(true);

    try {
      // Craft support representative grounding context with high excellence
      const agencySupportPrompt = `
        You are Faisal, Lead Systems Engineer and technical team representative of Risalah TechLabs.
        The client you are messaging is writing to you.
        User prompt: "${userMsg}"
        
        Provide a highly professional response representing Faisal. Assure the client that the engineering team is executing specs beautifully. Keep it to 2-3 sentences max in standard clean text.
      `;

      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: agencySupportPrompt })
      });
      const data = await response.json();
      
      setCommunicationsMessages(prev => [...prev, { 
        id: 'msg-reply-' + Date.now(),
        sender: "Faisal (Lead Architect)", 
        content: data.text || "Dispatch received and verified. The regional systems cluster is adjusting weights accordingly.", 
        time: "Now",
        isAi: true
      }]);
    } catch (error) {
      setCommunicationsMessages(prev => [...prev, { 
        id: 'msg-reply-' + Date.now(),
        sender: "Faisal (Lead Architect)", 
        content: "Secure sync broadcast recorded. The development cluster will review details immediately.", 
        time: "Now",
        isAi: true
      }]);
    } finally {
      setCommLoading(false);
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
          <Terminal className="size-5.5 text-cyan-400" />
          {DASHBOARD_COPY.MESSAGES.TITLE}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {DASHBOARD_COPY.MESSAGES.SUBTITLE}
        </p>
      </div>

      {/* Direct Chat Arena */}
      <div className="border border-[#1E2D45] bg-[#070B14]/60 backdrop-blur-md rounded-xl p-5 shadow-lg flex flex-col h-[520px]">
        
        {/* Chat log body scroll area */}
        <div className="flex-grow overflow-y-auto mb-4 flex flex-col gap-3.5 pr-2">
          {communicationsMessages.map((msg) => {
            const isMe = msg.sender === "You";
            return (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${
                  isMe ? 'self-end items-end' : 'self-start'
                }`}
              >
                <span className="font-mono text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none mb-1 select-none flex items-center gap-1">
                  {isMe ? <User className="size-2 text-cyan-500" /> : <Cpu className="size-2 text-blue-500 animate-pulse" />}
                  {msg.sender} &bull; {msg.time}
                </span>
                <div
                  className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                    isMe
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 border-transparent text-[#0A0F1E] font-medium'
                      : 'bg-[#0D1526]/80 border-[#1E2D45] text-slate-300'
                  }`}
                >
                  <p className="whitespace-pre-line font-sans">{msg.content}</p>
                </div>
              </div>
            );
          })}

          {commLoading && (
            <div className="self-start flex flex-col max-w-[80%]">
              <span className="font-mono text-[9px] text-cyan-400 font-bold uppercase tracking-widest leading-none mb-1 animate-pulse select-none">
                Faisal is compiling dispatch...
              </span>
              <div className="p-3.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-xs text-slate-400 flex items-center gap-2 font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                Connecting Solutions Node...
              </div>
            </div>
          )}
        </div>

        {/* Input Message Form */}
        <form onSubmit={handleSendCommMessage} className="flex gap-2">
          <input
            type="text"
            placeholder={DASHBOARD_COPY.MESSAGES.CHAT_PLACEHOLDER}
            value={commInput}
            onChange={(e) => setCommInput(e.target.value)}
            disabled={commLoading}
            className="flex-grow bg-[#0D1526]/40 border border-[#1E2D45] focus:border-cyan-500/80 rounded-lg text-slate-200 text-xs px-4 py-3 focus:outline-none transition-colors h-11 font-sans font-medium"
          />
          <Button
            type="submit"
            disabled={commLoading}
            className="bg-cyan-500 hover:bg-cyan-600 text-[#0A0F1E] font-bold p-3 rounded-lg h-11 w-11 flex items-center justify-center cursor-pointer shrink-0"
          >
            <Send className="size-4 text-[#0A0F1E]" />
          </Button>
        </form>

      </div>
    </motion.div>
  );
}
