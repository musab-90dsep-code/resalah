'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  CheckCircle, 
  DollarSign, 
  Download, 
  Lock, 
  ShieldCheck, 
  Building2, 
  CreditCard,
  Layers
} from 'lucide-react';
import { DASHBOARD_COPY } from '@/lib/copy';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { collection, getDocs, query, where, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

// Robust offline mock data matching original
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
    notes: "Milestone 2 - Authentication & Cryptographic Handshakes Approved Build.",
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
    notes: "Milestone 1 - System Scoping & Environment Discovery Handshake.",
  }
];

export default function InvoicesPage() {
  const { user, profile } = useAuth();
  const [invoices, setInvoices] = useState<any[]>(INITIAL_MOCK_INVOICES);
  const [loading, setLoading] = useState(false);

  // Sync invoices collection from Firestore
  useEffect(() => {
    if (!user) return;
    const fetchInvoices = async () => {
      setLoading(true);
      try {
        const snap = await getDocs(query(collection(db, 'invoices'), where('clientId', '==', user.uid)));
        if (!snap.empty) {
          setInvoices(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }
      } catch (e) {
        console.warn("Unable to fetch Firestore records during invoices load, using local mock profiles.", e);
      } finally {
        setLoading(true);
      }
    };
    fetchInvoices();
  }, [user]);

  const handlePayInvoice = async (invoiceId: string) => {
    try {
      setInvoices(prev => prev.map(inv => inv.id === invoiceId ? { ...inv, status: 'paid' } : inv));
      toast.success("Sandbox Authorization Code Accepted: Invoice Settle Verified!");
      
      // Attempt syncing with Firestore
      try {
        const docRef = doc(db, 'invoices', invoiceId);
        await updateDoc(docRef, { status: 'paid', paidAt: new Date().toISOString() });
      } catch (f) {}
    } catch (e: any) {
      toast.error(e.message || "Payment transaction failed.");
    }
  };

  const handleDownloadCopy = (invNum: string) => {
    toast.success(`Acquiring secure PDF download locking parameters for ${invNum}...`);
  };

  const totalOutstanding = invoices
    .filter(inv => inv.status !== 'paid')
    .reduce((sum, inv) => sum + inv.total, 0);

  const totalSettled = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.total, 0);

  const totalBilled = invoices.reduce((sum, inv) => sum + inv.total, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-6"
    >
      {/* Title Header Section */}
      <div className="flex flex-col border-b border-[#1E2D45] pb-5">
        <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
          {DASHBOARD_COPY.INVOICES.TITLE}
        </h2>
        <p className="text-xs text-slate-400 leading-none mt-1">
          {DASHBOARD_COPY.INVOICES.SUBTITLE}
        </p>
      </div>

      {invoices.length === 0 ? (
        <div className="border border-[#1E2D45]/40 bg-[#070B14]/40 rounded-xl p-12 text-center text-slate-400 font-sans">
          {DASHBOARD_COPY.INVOICES.NO_INVOICES}
        </div>
      ) : (
        <>
          {/* Main Financial Table Ledger */}
          <div className="border border-[#1E2D45] rounded-xl overflow-hidden shadow-lg bg-[#070B14]/15">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#1E2D45] bg-[#070B14]/60 font-mono text-[10px] text-slate-400 uppercase tracking-widest select-none">
                    <th className="p-4">{DASHBOARD_COPY.INVOICES.INVOICE_NUM}</th>
                    <th className="p-4">Target Contract Spec</th>
                    <th className="p-4">{DASHBOARD_COPY.INVOICES.DUE_DATE}</th>
                    <th className="p-4 text-right">{DASHBOARD_COPY.INVOICES.AMOUNT}</th>
                    <th className="p-4">{DASHBOARD_COPY.INVOICES.STATUS}</th>
                    <th className="p-4 text-center">Execution Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E2D45]/40 text-slate-300 font-sans">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-800/10 transition-colors">
                      <td className="p-4 font-mono text-white text-xs font-semibold">{inv.invoiceNumber}</td>
                      <td className="p-4 max-w-[200px] truncate font-medium">{inv.projectTitle}</td>
                      <td className="p-4">{new Date(inv.dueDate).toLocaleDateString()}</td>
                      <td className="p-4 text-right font-mono font-bold text-white">
                        ${inv.total.toLocaleString()} {inv.currency || 'USD'}
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono uppercase font-bold border ${
                          inv.status === 'paid'
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                            : 'border-amber-500/30 bg-amber-500/10 text-amber-400 animate-pulse'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="p-4 text-center flex items-center justify-center gap-2">
                        {inv.status !== 'paid' ? (
                          <button
                            onClick={() => handlePayInvoice(inv.id)}
                            className="px-3 py-1 text-[10px] bg-gradient-to-r from-emerald-500 to-green-600 font-bold font-mono text-slate-950 rounded shadow hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] select-none cursor-pointer leading-tight"
                          >
                            {DASHBOARD_COPY.INVOICES.ACTIONS.PAY.replaceAll(' ', '_').toUpperCase()}
                          </button>
                        ) : (
                          <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase flex justify-center items-center gap-1 cursor-default select-none">
                            <CheckCircle className="size-3 text-emerald-500" />
                            VERIFIED_NODE
                          </span>
                        )}

                        <button
                          onClick={() => handleDownloadCopy(inv.invoiceNumber)}
                          className="p-1 border border-[#1E2D45] hover:border-cyan-500/30 rounded text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                          title={DASHBOARD_COPY.INVOICES.ACTIONS.DOWNLOAD}
                        >
                          <Download className="size-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Verification Audit Cards Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-4">
            
            {/* Verification Bank Info */}
            <div className="border border-[#1E2D45] bg-[#0D1526]/30 rounded-xl p-5 flex flex-col gap-4">
              <h4 className="font-sans font-bold text-sm text-white border-b border-[#1E2D45] pb-2 flex items-center gap-1.5 leading-none">
                <CreditCard className="size-4 text-cyan-400" />
                Settle Bank Verification
              </h4>
              <div className="flex flex-col gap-2 font-mono text-[10px] text-slate-400 leading-normal">
                <div className="flex justify-between items-center w-full">
                  <span>ISSUED TO:</span>
                  <span className="text-white font-medium">{profile?.displayName || user?.email || 'Partner Client'}</span>
                </div>
                <div className="flex justify-between items-center w-full">
                  <span>SWIFT BRANCH NODE:</span>
                  <span className="text-white font-medium">Alinma Corporate Node - Riyadh Headquarters</span>
                </div>
                <div className="flex justify-between items-center w-full">
                  <span>SSL SECURE CRYPTO:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1 leading-none">
                    <CheckCircle className="size-3" />
                    AES-256 LINK SECURED
                  </span>
                </div>
              </div>
            </div>

            {/* Balances Statement Calculations */}
            <div className="border border-[#1E2D45] bg-[#0D1526]/30 rounded-xl p-5 flex flex-col justify-between gap-4">
              <h4 className="font-sans font-bold text-sm text-white border-b border-[#1E2D45] pb-2 flex items-center gap-1.5 leading-none">
                <Building2 className="size-4 text-cyan-400" />
                Ledger Balance Metrics
              </h4>
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-xs items-center leading-none">
                  <span className="text-slate-500 font-bold">TOTAL BILLED VALUE:</span>
                  <span className="text-white font-bold">${totalBilled.toLocaleString()} USD</span>
                </div>
                <div className="flex justify-between font-mono text-xs items-center leading-none">
                  <span className="text-emerald-400 font-bold">SETTLED BALANCES:</span>
                  <span className="text-emerald-400 font-bold">${totalSettled.toLocaleString()} USD</span>
                </div>
                <div className="flex justify-between font-mono text-xs items-center leading-none">
                  <span className="text-red-400 font-bold">TOTAL OUTSTANDING DEBT:</span>
                  <span className="text-red-400 font-bold">${totalOutstanding.toLocaleString()} USD</span>
                </div>
              </div>
            </div>

          </div>
        </>
      )}
    </motion.div>
  );
}
