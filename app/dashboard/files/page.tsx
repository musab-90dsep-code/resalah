'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  FolderOpen, 
  UploadCloud, 
  FileText, 
  Trash2, 
  Download, 
  Lock, 
  Eye, 
  Database,
  Search
} from 'lucide-react';
import { DASHBOARD_COPY } from '@/lib/copy';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export default function FilesPage() {
  const { user } = useAuth();
  
  // File assets lists state
  const [files, setFiles] = useState<any[]>([
    { id: 'file-1', name: 'Software_Architecture_Specs_v1.4.pdf', category: 'document', size: 4500000, mimeType: 'application/pdf', uploadedBy: 'System Architect Fatima', hash: '0x3FB2A9D', createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleString() },
    { id: 'file-2', name: 'Database_Relational_Model_ERP.png', category: 'design', size: 1200000, mimeType: 'image/png', uploadedBy: 'You', hash: '0x992B10F', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleString() },
    { id: 'file-3', name: 'Alinma_Endpoint_Handshake_Codes.json', category: 'code', size: 342000, mimeType: 'application/json', uploadedBy: 'Lead Architect Salim', hash: '0xA4E2F78', createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toLocaleString() },
  ]);
  const [fileFilter, setFileFilter] = useState<string>('all');
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadingFileName, setUploadingFileName] = useState('');

  const handleSimulatedFileUpload = (fileName: string, fileSize: number, fileType: string) => {
    if (fileSize > 20 * 1024 * 1024) {
      toast.error("Security constraint violation: Payload size exceeds 20MB limit.");
      return;
    }
    
    setUploadingFileName(fileName);
    setUploadProgress(10);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev === null) {
          clearInterval(interval);
          return null;
        }
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const fileCategoryMap: Record<string, string> = {
              'application/pdf': 'document',
              'image/png': 'design',
              'image/jpeg': 'design',
              'application/json': 'code',
              'text/plain': 'other',
            };
            
            const guessedCategory = fileCategoryMap[fileType] || 'other';
            const secureHash = '0x' + Array.from({ length: 16 }, () => 
              Math.floor(Math.random() * 16).toString(16)
            ).join('').toUpperCase();
            
            const newFile = {
              id: 'file-' + Date.now(),
              name: fileName,
              category: guessedCategory,
              size: fileSize,
              mimeType: fileType,
              uploadedBy: 'You',
              hash: secureHash,
              createdAt: new Date().toLocaleString()
            };
            
            setFiles(prevFiles => [newFile, ...prevFiles]);
            setUploadProgress(null);
            setUploadingFileName('');
            toast.success(`Encrypted file dispatch verified: ${fileName} uploaded to vault!`);
          }, 400);
          return 100;
        }
        return prev + 15;
      });
    }, 120);
  };

  const handleDeleteFile = (fileId: string, fileName: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
    toast.success(`File successfully purged from vault security lists: ${fileName}`);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      handleSimulatedFileUpload(droppedFile.name, droppedFile.size, droppedFile.type);
    }
  };

  const handleDownload = (name: string) => {
    toast.success(`Establishing dynamic SSL handshake... Downloading ${name}`);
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
          <FolderOpen className="size-5.5 text-cyan-400" />
          {DASHBOARD_COPY.FILES.TITLE}
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {DASHBOARD_COPY.FILES.SUBTITLE}
        </p>
      </div>

      {/* Drag and Drop Zone Container */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all ${
          dragActive
            ? 'border-cyan-500 bg-cyan-500/5'
            : 'border-[#1E2D45] bg-[#070B14]/20 hover:border-cyan-500/40'
        }`}
      >
        {uploadProgress !== null ? (
          <div className="flex flex-col items-center w-full max-w-xs gap-3 select-none">
            <span className="text-xs font-mono font-bold text-cyan-400 animate-pulse uppercase tracking-wider">
              ENCRYPTING PAYLOAD: {uploadingFileName}
            </span>
            <div className="w-full bg-[#1E2D45] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-cyan-500 h-full transition-all duration-150"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-slate-500">{uploadProgress}% COMPLETE</span>
          </div>
        ) : (
          <label className="flex flex-col items-center cursor-pointer gap-2 text-center w-full select-none">
            <UploadCloud className="size-10 text-cyan-400/85 hover:text-cyan-400 transition-colors mx-auto" />
            <div className="flex flex-col">
              <span className="text-xs text-slate-200 font-semibold font-sans">
                {DASHBOARD_COPY.FILES.UPLOADER.DRAG.split(', or')[0]}
              </span>
              <span className="text-[11px] text-cyan-400 hover:underline mt-1 font-sans">
                or browse local files
              </span>
            </div>
            <span className="text-[9px] font-mono text-slate-500">
              {DASHBOARD_COPY.FILES.UPLOADER.LIMITS}
            </span>
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  const f = e.target.files[0];
                  handleSimulatedFileUpload(f.name, f.size, f.type);
                }
              }}
            />
          </label>
        )}
      </div>

      {/* Categories Filtering Panel */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#1E2D45]/60 pb-2 gap-3">
          <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none select-none">
            <Database className="size-3.5 text-cyan-400" />
            SECURE VAULT FILTER
          </h3>
          <div className="flex gap-1 bg-[#0D1526]/50 border border-[#1E2D45] p-1 rounded-lg">
            {['all', 'document', 'design', 'code', 'other'].map(cat => (
              <button
                key={cat}
                onClick={() => setFileFilter(cat)}
                className={`px-2.5 py-1 rounded text-[10px] font-semibold uppercase font-mono transition-all cursor-pointer ${
                  fileFilter === cat
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold'
                    : 'text-slate-400 hover:text-white border border-transparent hover:bg-slate-800/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic File Grid */}
        <div className="flex flex-col gap-2.5">
          {files.filter(f => fileFilter === 'all' || f.category === fileFilter).length === 0 ? (
            <div className="border border-[#1E2D45]/40 rounded-xl p-8 text-center text-slate-500 text-xs font-sans">
              {DASHBOARD_COPY.FILES.NO_FILES}
            </div>
          ) : (
            files
              .filter(f => fileFilter === 'all' || f.category === fileFilter)
              .map(file => (
                <div
                  key={file.id}
                  className="border border-[#1E2D45]/50 bg-[#070B14]/40 hover:bg-[#070B14]/60 rounded-xl p-4 flex items-center justify-between gap-4 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#0F1C36] border border-[#1E2D45] flex items-center justify-center shrink-0">
                      <FileText className="size-4.5 text-cyan-400" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span 
                        className="text-xs font-semibold text-white truncate hover:text-cyan-400 cursor-pointer transition-colors"
                        onClick={() => handleDownload(file.name)}
                      >
                        {file.name}
                      </span>
                      <div className="flex gap-2 items-center text-[10px] font-mono text-slate-500 mt-1 flex-wrap font-bold header-none">
                        <span className="px-1.5 py-0.5 rounded bg-[#101F3D] text-[9px] text-cyan-400 border border-cyan-500/10 uppercase leading-none">{file.category}</span>
                        <span>&bull;</span>
                        <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                        <span>&bull;</span>
                        <span>By {file.uploadedBy}</span>
                        <span>&bull;</span>
                        <span className="text-slate-600 font-bold">SHA-256 CHECK: {file.hash}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleDownload(file.name)}
                      className="p-2 border border-[#1E2D45] hover:border-cyan-500/30 rounded-lg text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                      title="Download File"
                    >
                      <Download className="size-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteFile(file.id, file.name)}
                      className="p-2 border border-red-500/10 hover:border-red-500/30 rounded-lg text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                      title="Purge File"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </motion.div>
  );
}
