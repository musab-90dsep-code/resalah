// components/layout/Footer.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GLOBAL_COPY } from '@/lib/copy';
import { Mail, MapPin, ArrowUpRight, Layers } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetHash: string) => {
    if (pathname === '/') {
      e.preventDefault();
      const el = document.getElementById(targetHash.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', targetHash);
      }
    }
  };

  return (
    <footer 
      id="app_footer"
      className="relative bg-[#070B14] border-t border-[#1E2D45] overflow-hidden"
    >
      {/* Visual cyber mesh/fade background */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#06B6D4]/30 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#06B6D4]/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Main Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link 
              href="/" 
              className="flex items-center gap-2 group cursor-pointer focus:outline-none"
              onClick={(e) => {
                if (pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#3B82F6] shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                <Layers className="size-4 text-[#0A0F1E] stroke-[2.5]" />
              </div>
              <span className="font-sans font-bold text-base tracking-tight text-white">
                {GLOBAL_COPY.APP_NAME}
              </span>
            </Link>
            
            <p className="font-sans text-xs text-slate-400 leading-relaxed max-w-sm">
              {GLOBAL_COPY.FOOTER.DESC}
            </p>

            <div className="flex flex-col gap-2.5 mt-2 font-mono text-[11px] text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="size-3.5 text-[#06B6D4] shrink-0 mt-0.5" />
                <span>{GLOBAL_COPY.FOOTER.LOCATION}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-3.5 text-[#06B6D4] shrink-0" />
                <a 
                  href={`mailto:${GLOBAL_COPY.FOOTER.SUPPORT_EMAIL}`}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {GLOBAL_COPY.FOOTER.SUPPORT_EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Links: Services Card */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-white">
              {GLOBAL_COPY.FOOTER.SECTIONS.SERVICES}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-400 font-medium">
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => handleNavClick(e, '#services')}
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-block cursor-pointer"
                >
                  Web Architectures
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => handleNavClick(e, '#services')}
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-block cursor-pointer"
                >
                  Mobile Ecosystems
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => handleNavClick(e, '#services')}
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-block cursor-pointer"
                >
                  Cognitive AI Pipelines
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => handleNavClick(e, '#services')}
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-block cursor-pointer"
                >
                  High Availability Cloud
                </a>
              </li>
            </ul>
          </div>

          {/* Links: Agency */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-white">
              {GLOBAL_COPY.FOOTER.SECTIONS.AGENCY}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-400 font-medium">
              <li>
                <a 
                  href="#" 
                  onClick={(e) => {
                    if (pathname === '/') {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-block cursor-pointer"
                >
                  Overview
                </a>
              </li>
              <li>
                <a 
                  href="#portfolio" 
                  onClick={(e) => handleNavClick(e, '#portfolio')}
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-block cursor-pointer"
                >
                  Deployments Archive
                </a>
              </li>
              <li>
                <a 
                  href="#team" 
                  onClick={(e) => handleNavClick(e, '#team')}
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-block cursor-pointer"
                >
                  Architecture Board
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-block cursor-pointer"
                >
                  System Consultations
                </a>
              </li>
            </ul>
          </div>

          {/* Links: Client Portal */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-white">
              {GLOBAL_COPY.FOOTER.SECTIONS.PORTAL}
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-400 font-medium">
              <li>
                <Link 
                  href="/auth/login"
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-flex items-center gap-1 group/link cursor-pointer"
                >
                  Sign In to Portal
                  <ArrowUpRight className="size-3 text-slate-500 group-hover/link:text-[#06B6D4] transition-colors" />
                </Link>
              </li>
              <li>
                <Link 
                  href="/auth/register"
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-flex items-center gap-1 group/link cursor-pointer"
                >
                  Register Account
                  <ArrowUpRight className="size-3 text-slate-500 group-hover/link:text-[#06B6D4] transition-colors" />
                </Link>
              </li>
              <li>
                <Link 
                  href="/dashboard"
                  className="hover:text-white hover:translate-x-0.5 transition-all inline-flex items-center gap-1 group/link cursor-pointer"
                >
                  Active Boards
                  <ArrowUpRight className="size-3 text-slate-500 group-hover/link:text-[#06B6D4] transition-colors" />
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Block */}
        <div className="border-t border-[#1E2D45] mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-slate-500">
            &copy; {currentYear} {GLOBAL_COPY.APP_NAME}. {GLOBAL_COPY.FOOTER.RIGHTS}
          </p>
          <div className="flex gap-5 text-[10px] font-mono text-slate-500">
            <a href="#" className="hover:text-white transition-colors cursor-pointer">PRIVACY_PROTOCOL</a>
            <a href="#" className="hover:text-white transition-colors cursor-pointer">TERMS_OF_SERVICE</a>
            <a href="#" className="hover:text-white transition-colors cursor-pointer text-[#06B6D4]">SECURE_SOCKET_SSL</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
