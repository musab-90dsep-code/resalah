// components/layout/Navbar.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { GLOBAL_COPY } from '@/lib/copy';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { logoImage } from '@/lib/utils/constants'; 
import { 
  Menu, 
  X, 
  User, 
  LayoutDashboard, 
  LogOut, 
  Loader2,
  Layers,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const { user, profile, loading, logout, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Scroll tracking for blurred background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Track active section hash
      if (pathname === '/') {
        const sections = ['services', 'portfolio', 'team', 'contact'];
        const current = sections.find(section => {
          const el = document.getElementById(section);
          if (el) {
            const rect = el.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
          }
          return false;
        });
        setActiveHash(current ? `#${current}` : '');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Handle section click
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetHash: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (pathname === '/') {
      const el = document.getElementById(targetHash.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', targetHash);
        setActiveHash(targetHash);
      }
    } else {
      router.push(`/${targetHash}`);
    }
  };

  const navItems = [
    { label: GLOBAL_COPY.NAV.HOME, hash: '#' },
    { label: GLOBAL_COPY.NAV.SERVICES, hash: '#services' },
    { label: GLOBAL_COPY.NAV.PORTFOLIO, hash: '#portfolio' },
    { label: GLOBAL_COPY.NAV.TEAM, hash: '#team' },
    { label: GLOBAL_COPY.NAV.CONTACT, hash: '#contact' },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  return (
    <>
      <header
        id="app_navbar"
        className={cn(
          'fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 border-b',
          scrolled 
            ? 'bg-[#0A0F1E]/85 backdrop-blur-md border-[#1E2D45] py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
            : 'bg-transparent border-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          
          {/* Brand/Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                window.history.pushState(null, '', '/');
                setActiveHash('');
              }
            }}
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#3B82F6] shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-300">
              <Layers className="size-5 text-[#0A0F1E] stroke-[2.5]" />
              <div className="absolute inset-x-0 h-px bottom-0 bg-white/20 rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-lg leading-tight tracking-tight text-white group-hover:text-[#06B6D4] transition-colors duration-300">
                {GLOBAL_COPY.APP_NAME.split(' ')[0]}
                <span className="text-[#06B6D4] group-hover:text-white transition-colors duration-300">
                  {' '}{GLOBAL_COPY.APP_NAME.split(' ')[1]}
                </span>
              </span>
              <span className="font-sans text-[9px] tracking-widest text-slate-400 font-medium uppercase mt-[1px]">
                SYSTEMS ARCHITECTS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = (item.hash === '#' && activeHash === '') || activeHash === item.hash;
              return (
                <a
                  key={item.label}
                  href={item.hash || '/'}
                  onClick={(e) => handleNavClick(e, item.hash)}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium rounded-md tracking-wide transition-colors duration-300 focus:outline-none',
                    isActive 
                      ? 'text-[#06B6D4]' 
                      : 'text-slate-300 hover:text-white'
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action (Portal or User menu) */}
          <div className="hidden md:flex items-center gap-4">
            {loading ? (
              <Loader2 className="animate-spin size-5 text-[#06B6D4]" />
            ) : user ? (
              <div className="relative">
                <button
                  id="user-menu-btn"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1E2D45] bg-[#0D1526]/50 hover:bg-[#1E2D45]/50 hover:border-[#06B6D4]/50 text-slate-200 transition-all duration-300 focus:outline-none"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#06B6D4]/20 to-[#3B82F6]/20 border border-[#06B6D4]/30 flex items-center justify-center">
                    <User className="size-3 text-[#06B6D4]" />
                  </div>
                  <span className="text-xs font-semibold max-w-[120px] truncate">
                    {profile?.displayName || user.displayName || 'Client'}
                  </span>
                  <ChevronDown className={cn("size-3.5 text-slate-400 transition-transform duration-300", userMenuOpen && "rotate-180")} />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setUserMenuOpen(false)} 
                      />
                      <motion.div
                        id="user-dropdown"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-48 rounded-lg border border-[#1E2D45] bg-[#0D1526] p-1.5 shadow-xl z-20"
                      >
                        <div className="px-3 py-2 border-b border-[#1E2D45] mb-1">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                            {profile?.role === 'admin' ? 'Administrator' : 'Client Partner'}
                          </p>
                          <p className="text-xs font-semibold text-white truncate">
                            {profile?.displayName || user.email}
                          </p>
                        </div>

                        <Link
                          href={isAdmin ? '/admin' : '/dashboard'}
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-md text-slate-300 hover:text-white hover:bg-[#1E2D45]/50 transition-colors text-xs font-medium cursor-pointer"
                        >
                          <LayoutDashboard className="size-3.5 text-[#06B6D4]" />
                          {GLOBAL_COPY.NAV.DASHBOARD}
                        </Link>

                        <button
                          onClick={() => {
                            setUserMenuOpen(false);
                            handleLogout();
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors text-xs font-medium cursor-pointer text-left"
                        >
                          <LogOut className="size-3.5" />
                          {GLOBAL_COPY.NAV.LOGOUT}
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link href="/auth/login">
                <Button 
                  id="navbar-cta-portal"
                  variant="outline" 
                  className="relative group border-[#06B6D4]/30 hover:border-[#06B6D4] bg-[#0A0F1E] text-white px-5 py-2 hover:bg-[#06B6D4]/10 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 font-semibold flex items-center gap-1.5">
                    {GLOBAL_COPY.NAV.LOGIN}
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    >
                      →
                    </motion.span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#06B6D4]/0 via-[#06B6D4]/10 to-[#3B82F6]/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-3">
            {loading && <Loader2 className="animate-spin size-5 text-[#06B6D4]" />}
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-[#1E2D45] bg-[#0A0F1E] text-slate-300 hover:text-white hover:border-[#06B6D4]/50 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              id="mobile-drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-45 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              id="mobile-nav-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-[#0A0F1E] border-l border-[#1E2D45] z-50 p-6 flex flex-col shadow-2xl md:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#1E2D45] pb-5 mb-6">
                <span className="font-sans font-bold text-base text-white tracking-tight">
                  {GLOBAL_COPY.APP_NAME}
                </span>
                <button
                  id="mobile-menu-close"
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-md border border-[#1E2D45] text-slate-400 hover:text-white focus:outline-none"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="flex flex-col gap-2 flex-grow">
                {navItems.map((item) => {
                  const isActive = (item.hash === '#' && activeHash === '') || activeHash === item.hash;
                  return (
                    <a
                      key={item.label}
                      href={item.hash || '/'}
                      onClick={(e) => handleNavClick(e, item.hash)}
                      className={cn(
                        'px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-all border border-transparent',
                        isActive 
                          ? 'text-[#06B6D4] bg-[#06B6D4]/5 border-[#06B6D4]/20' 
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/20'
                      )}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              {/* Mobile Actions in Drawer */}
              <div className="border-t border-[#1E2D45] pt-6 flex flex-col gap-3">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#0D1526]/50 border border-[#1E2D45] mb-1">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#06B6D4]/30 to-[#3B82F6]/10 border border-[#06B6D4]/30 flex items-center justify-center">
                        <User className="size-4 text-[#06B6D4]" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-bold text-white truncate">
                          {profile?.displayName || user.displayName || 'Authorized Client'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
                          {profile?.role === 'admin' ? 'SYSTEMS ADMIN' : 'CLIENT PARTNER'}
                        </span>
                      </div>
                    </div>
                    
                    <Link href={isAdmin ? '/admin' : '/dashboard'} onClick={() => setIsOpen(false)} className="w-full">
                      <Button className="w-full justify-center bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] text-[#0A0F1E] font-bold py-2.5">
                        <LayoutDashboard className="size-4 mr-1.5" />
                        Go to Dashboard
                      </Button>
                    </Link>

                    <Button 
                      onClick={() => {
                        setIsOpen(false);
                        handleLogout();
                      }}
                      variant="outline" 
                      className="w-full justify-center border-red-500/10 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                    >
                      <LogOut className="size-4 mr-1.5" />
                      {GLOBAL_COPY.NAV.LOGOUT}
                    </Button>
                  </>
                ) : (
                  <Link href="/auth/login" onClick={() => setIsOpen(false)} className="w-full">
                    <Button className="w-full justify-center bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] text-[#0A0F1E] font-bold py-2.5">
                      <User className="size-4 mr-1.5" />
                      {GLOBAL_COPY.NAV.LOGIN}
                    </Button>
                  </Link>
                )}
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
