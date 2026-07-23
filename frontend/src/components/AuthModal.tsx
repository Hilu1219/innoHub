'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Lock, LogIn, UserPlus, ShieldCheck, Building2, Lightbulb, Award } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { authModalMode, setAuthModalMode, login, register } = useApp();

  // Form states
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');

  // Register states
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<'startup' | 'innovator' | 'mentor'>('innovator');
  const [regCompany, setRegCompany] = useState('');
  const [regBio, setRegBio] = useState('');

  if (!authModalMode) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameOrEmail.trim()) return;
    login(usernameOrEmail, password);
    setUsernameOrEmail('');
    setPassword('');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regUsername.trim() || !regEmail.trim()) return;

    register({
      username: regUsername,
      email: regEmail,
      role: regRole,
      companyName: regCompany || undefined,
      bio: regBio || undefined,
    });

    setRegUsername('');
    setRegEmail('');
    setRegPassword('');
    setRegCompany('');
    setRegBio('');
  };

  const fillQuickDemo = (userStr: string) => {
    login(userStr);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header Bar */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#006877]/30 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-[#006877] flex items-center justify-center text-white">
              {authModalMode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">
                {authModalMode === 'login' ? 'Secure Portal Login' : 'Create InnoHub Account'}
              </h3>
              <p className="text-xs text-slate-300">Ministry of Innovation & Technology</p>
            </div>
          </div>
          <button
            onClick={() => setAuthModalMode(null)}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors relative z-10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle Header */}
        <div className="flex border-b border-slate-100 text-xs font-bold bg-slate-50">
          <button
            onClick={() => setAuthModalMode('login')}
            className={`flex-1 py-3 text-center transition-all cursor-pointer ${
              authModalMode === 'login'
                ? 'bg-white text-[#006877] border-b-2 border-[#006877]'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setAuthModalMode('register')}
            className={`flex-1 py-3 text-center transition-all cursor-pointer ${
              authModalMode === 'register'
                ? 'bg-white text-[#006877] border-b-2 border-[#006877]'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Create New Account
          </button>
        </div>

        {/* Login Form */}
        {authModalMode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Username or Email
              </label>
              <input
                type="text"
                required
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                placeholder="e.g. HabeshaTech or innovator@domain.et"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#006877] hover:bg-[#004d58] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Sign In to Account</span>
            </button>

            {/* Quick Demo Credentials Assistant */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block text-center">
                Instant Demo Account Credentials
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => fillQuickDemo('HabeshaTech')}
                  className="p-2 rounded-xl bg-[#eff9fa] text-[#006877] border border-[#cbecee] text-[11px] font-bold hover:bg-[#cbecee] transition-all cursor-pointer flex flex-col items-center gap-1"
                >
                  <Building2 className="w-4 h-4" />
                  <span>Startup</span>
                </button>
                <button
                  type="button"
                  onClick={() => fillQuickDemo('Abebe_Innovator')}
                  className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold hover:bg-emerald-100 transition-all cursor-pointer flex flex-col items-center gap-1"
                >
                  <Lightbulb className="w-4 h-4" />
                  <span>Innovator</span>
                </button>
                <button
                  type="button"
                  onClick={() => fillQuickDemo('Dr_Almaz_Mentor')}
                  className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold hover:bg-amber-100 transition-all cursor-pointer flex flex-col items-center gap-1"
                >
                  <Award className="w-4 h-4" />
                  <span>Mentor</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Register Form */}
        {authModalMode === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="p-6 space-y-3.5">
            {/* Role Radio Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Select Account Role
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRegRole('startup')}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    regRole === 'startup'
                      ? 'bg-[#006877] text-white border-[#006877] shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Startup</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRegRole('innovator')}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    regRole === 'innovator'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <Lightbulb className="w-4 h-4" />
                  <span>Innovator</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRegRole('mentor')}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    regRole === 'mentor'
                      ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>Mentor</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={regUsername}
                onChange={(e) => setRegUsername(e.target.value)}
                placeholder="e.g. Abebe_Dev"
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="user@domain.et"
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
              />
            </div>

            {regRole === 'startup' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Company / Organization Name
                </label>
                <input
                  type="text"
                  value={regCompany}
                  onChange={(e) => setRegCompany(e.target.value)}
                  placeholder="e.g. Habesha Tech Solutions"
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Create Account</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
