'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  Target, 
  LayoutDashboard, 
  User, 
  Info, 
  Mail, 
  LogIn,
  UserPlus,
  LogOut, 
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const { currentUser, isAuthenticated, logout, setAuthModalMode } = useApp();

  const mainNav = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Challenges', href: '/challenges', icon: Target },
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Profile', href: '/profile', icon: User },
  ];

  const supportNav = [
    { label: 'About InnoHub', href: '/about', icon: Info },
    { label: 'Contact Us', href: '/contact', icon: Mail },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Fixed Vertical Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-[270px] bg-white border-r border-slate-200 z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header with Ministry Logo */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-11 w-auto max-w-[200px]">
              <img
                src="/images/mint-logo.png"
                alt="Ministry of Innovation & Technology Logo"
                className="h-11 w-auto object-contain drop-shadow-sm group-hover:scale-[1.02] transition-transform"
              />
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 pt-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Main Menu
          </div>

          {mainNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 relative group ${
                  isActive
                    ? 'bg-[#eff9fa] text-[#006877] font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#006877]'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#006877] rounded-r-md" />
                )}
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-[#006877]' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="px-3 pb-2 pt-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Support
          </div>

          {supportNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 relative group ${
                  isActive
                    ? 'bg-[#eff9fa] text-[#006877] font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#006877]'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#006877] rounded-r-md" />
                )}
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-[#006877]' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Account Section Links */}
          <div className="px-3 pb-2 pt-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Account
          </div>

          {!isAuthenticated ? (
            <>
              <button
                onClick={() => {
                  onClose();
                  setAuthModalMode('login');
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#006877] transition-all text-left cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-slate-400" />
                <span>Sign In</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  setAuthModalMode('register');
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-[#006877] text-white hover:bg-[#004d58] transition-all cursor-pointer shadow-xs mt-1"
              >
                <UserPlus className="w-4 h-4 text-white" />
                <span>Create Account</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                onClose();
                logout();
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-all text-left cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-rose-500" />
              <span>Sign Out</span>
            </button>
          )}
        </nav>

        {/* User Profile Card Footer */}
        {isAuthenticated && currentUser && (
          <div className="p-3.5 border-t border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#006877] to-[#008fa4] text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
                {currentUser.username.charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden flex-1">
                <div className="text-xs font-bold text-slate-900 truncate flex items-center gap-1">
                  {currentUser.username}
                  <ShieldCheck className="w-3.5 h-3.5 text-[#006877] inline" />
                </div>
                <div className="text-[11px] font-semibold text-[#006877] capitalize">
                  {currentUser.role}
                </div>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
