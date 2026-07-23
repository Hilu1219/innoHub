'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import { Menu, Search, Bell, LogIn, UserPlus, LogOut, ShieldCheck, User } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { currentUser, isAuthenticated, logout, setAuthModalMode } = useApp();

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4">
      {/* Mobile Menu & Logo */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Link href="/" className="flex items-center">
          <img
            src="/images/mint-logo.png"
            alt="Ministry Logo"
            className="h-9 w-auto object-contain"
          />
        </Link>
      </div>

      {/* Global Search Input (Desktop) */}
      <div className="hidden md:flex items-center gap-2 max-w-md w-full bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 text-sm text-slate-600 focus-within:border-[#006877] focus-within:ring-2 focus-within:ring-[#006877]/10 transition-all">
        <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search challenges, startups, or solutions..."
          className="bg-transparent border-none outline-none w-full text-slate-800 placeholder-slate-400 text-xs sm:text-sm"
        />
      </div>

      {/* User Authentication & Controls */}
      <div className="flex items-center gap-3">
        {isAuthenticated && currentUser ? (
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Authenticated User Badge */}
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 px-3 py-1.5 rounded-xl">
              <div className="w-7 h-7 rounded-full bg-[#006877] text-white flex items-center justify-center font-bold text-xs">
                {currentUser.username.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  {currentUser.username}
                  <ShieldCheck className="w-3.5 h-3.5 text-[#006877]" />
                </div>
                <div className="text-[10px] font-semibold text-[#006877] capitalize">
                  {currentUser.role}
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAuthModalMode('login')}
              className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
            <button
              onClick={() => setAuthModalMode('register')}
              className="px-3.5 py-2 rounded-xl bg-[#006877] text-white hover:bg-[#004d58] text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Register</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
