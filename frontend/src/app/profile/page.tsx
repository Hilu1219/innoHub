'use client';

import React from 'react';
import { useApp } from '../../context/AppContext';
import { User, ShieldCheck, Mail, Building2, Phone, LogIn, UserPlus } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, isAuthenticated, setAuthModalMode } = useApp();

  if (!isAuthenticated || !currentUser) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#eff9fa] text-[#006877] flex items-center justify-center mx-auto">
          <User className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Sign In to Access Your Profile</h2>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Please log in to your registered account or create a new profile to manage your role, challenges, and submissions.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setAuthModalMode('login')}
            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In</span>
          </button>
          <button
            onClick={() => setAuthModalMode('register')}
            className="px-4 py-2 rounded-xl bg-[#006877] text-white hover:bg-[#004d58] text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Account</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <User className="w-7 h-7 text-[#006877]" />
          My Profile
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Account information and role settings
        </p>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        {/* User Badge Header */}
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#006877] to-[#008fa4] text-white flex items-center justify-center font-black text-2xl shadow-md">
            {currentUser.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
              {currentUser.username}
              <ShieldCheck className="w-5 h-5 text-[#006877]" />
            </h2>
            <span className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-bold bg-[#eff9fa] text-[#006877] border border-[#cbecee] capitalize">
              {currentUser.role} Account
            </span>
          </div>
        </div>

        {/* Profile Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Username</span>
            <span className="text-sm font-bold text-slate-800">{currentUser.username}</span>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</span>
            <span className="text-sm font-bold text-slate-800">{currentUser.email}</span>
          </div>

          {currentUser.companyName && (
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Company Name</span>
              <span className="text-sm font-bold text-slate-800">{currentUser.companyName}</span>
            </div>
          )}

          {currentUser.phone && (
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Phone Contact</span>
              <span className="text-sm font-bold text-slate-800">{currentUser.phone}</span>
            </div>
          )}

          <div className="sm:col-span-2 p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Professional Bio</span>
            <p className="text-sm text-slate-700 leading-relaxed">{currentUser.bio || 'No bio provided.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
