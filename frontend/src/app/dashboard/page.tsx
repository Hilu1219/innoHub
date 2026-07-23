'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/StatCard';
import { 
  Building2, 
  Lightbulb, 
  Award, 
  PlusCircle, 
  Search, 
  UserCog, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  FileText,
  Users,
  Target,
  Sparkles,
  TrendingUp,
  Activity,
  ShieldCheck,
  Zap,
  LogIn,
  UserPlus
} from 'lucide-react';

export default function DashboardPage() {
  const { 
    currentUser, 
    isAuthenticated,
    setAuthModalMode,
    challenges, 
    solutions, 
    setSelectedChallenge, 
    openChallengeModal,
    setIsCreateModalOpen 
  } = useApp();

  const totalSolutions = solutions.length;
  const username = currentUser?.username || '';
  const myChallenges = challenges.filter((c) => c.startupName.toLowerCase().includes(username.toLowerCase()) || currentUser?.role === 'startup');
  const mySolutions = solutions.filter((s) => s.innovatorName.toLowerCase().includes(username.toLowerCase()) || currentUser?.role === 'innovator');
  const pendingReviews = solutions.filter((s) => !s.isApproved);

  if (!isAuthenticated || !currentUser) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#eff9fa] text-[#006877] flex items-center justify-center mx-auto">
          <Activity className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Sign In to Access Dashboard</h2>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Please log in to your account or register to manage your posted challenges, solution submissions, and mentor reviews.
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
    <div className="space-y-8">
      {/* Universal Dashboard Title Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Activity className="w-7 h-7 text-[#006877]" />
            National Innovation Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time ecosystem analytics, role management, and active challenge tools
          </p>
        </div>

        {/* Global Quick Actions Bar */}
        <div className="flex items-center gap-2 flex-wrap">
          {currentUser.role === 'startup' && (
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#006877] text-white text-xs font-bold hover:bg-[#004d58] transition-all shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Challenge</span>
            </button>
          )}
          <Link
            href="/challenges"
            className="px-4 py-2 rounded-xl bg-[#059669] text-white text-xs font-bold hover:bg-emerald-700 transition-all shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Browse All</span>
          </Link>
        </div>
      </div>

      {/* Role Greeting Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#006877] rounded-3xl p-6 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md text-amber-400 flex items-center justify-center font-black text-2xl shadow-inner border border-white/20">
            {currentUser.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-extrabold text-white">Welcome back, {currentUser.username}!</h3>
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-slate-900 capitalize">
                {currentUser.role} Account
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              {currentUser.companyName ? `Company: ${currentUser.companyName}` : currentUser.bio || 'Ministry of Innovation & Technology Community Member'}
            </p>
          </div>
        </div>
      </div>

      {/* Ecosystem Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Registered Users"
          value={128}
          icon={Users}
          variant="teal"
          description="Innovators, Startups & Mentors"
        />
        <StatCard
          title="Active Challenges"
          value={challenges.length}
          icon={Target}
          variant="emerald"
          description="Open Problem Statements"
        />
        <StatCard
          title="Submitted Proposals"
          value={totalSolutions}
          icon={Lightbulb}
          variant="amber"
          description="Evaluated Tech Solutions"
        />
        <StatCard
          title="Collaborations Initiated"
          value={14}
          icon={TrendingUp}
          variant="rose"
          description="Active Industry Pilots"
        />
      </section>

      {/* Role-Specific Interactive Workspaces */}
      {currentUser.role === 'startup' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Startup Posted Challenges */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#006877]" />
                My Posted Challenges ({myChallenges.length})
              </h3>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-3 py-1 rounded-xl bg-[#006877] text-white text-xs font-bold hover:bg-[#004d58] transition-all cursor-pointer"
              >
                + New Challenge
              </button>
            </div>
            <div className="space-y-3">
              {myChallenges.map((ch) => (
                <div key={ch.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{ch.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Deadline: {ch.deadline} • Reward: {ch.reward}</p>
                  </div>
                  <button
                    onClick={() => openChallengeModal(ch)}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#006877] hover:bg-[#eff9fa] transition-all cursor-pointer"
                  >
                    View Proposals
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              Startup Action Center
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="w-full p-4 rounded-xl bg-[#006877] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#004d58] transition-all shadow-xs cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                Post New Technical Challenge
              </button>
              <Link
                href="/challenges"
                className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-all cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#006877]" />
                Browse All Marketplace Submissions
              </Link>
            </div>
          </div>
        </div>
      )}

      {currentUser.role === 'innovator' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Available Open Challenges for Innovators */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-emerald-600" />
              Open Challenges Ready for Submission ({challenges.length})
            </h3>
            <div className="space-y-3">
              {challenges.map((ch) => (
                <div key={ch.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{ch.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{ch.startupName} • Reward: {ch.reward}</p>
                  </div>
                  <button
                    onClick={() => openChallengeModal(ch, true)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#059669] text-white text-xs font-bold hover:bg-emerald-700 transition-all shadow-xs cursor-pointer"
                  >
                    Submit Proposal
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* My Submitted Solutions */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#006877]" />
              My Submitted Solutions ({mySolutions.length})
            </h3>
            <div className="space-y-3">
              {mySolutions.map((sol) => (
                <div key={sol.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{sol.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Submitted: {sol.submittedAt}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${sol.isApproved ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                    {sol.isApproved ? 'Approved' : 'Pending Review'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentUser.role === 'mentor' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Solution Reviews for Mentors */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Pending Solution Evaluations ({pendingReviews.length})
            </h3>
            <div className="space-y-3">
              {pendingReviews.map((sol) => {
                const parentCh = challenges.find((c) => c.id === sol.challengeId);
                return (
                  <div key={sol.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{sol.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">By {sol.innovatorName}</p>
                    </div>
                    {parentCh && (
                      <button
                        onClick={() => openChallengeModal(parentCh)}
                        className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 transition-all shadow-xs cursor-pointer"
                      >
                        Evaluate & Rate
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mentorship Feedback Policy */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">Mentorship Guidelines</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              As an official mentor representing the Ministry of Innovation & Technology, rate solutions based on architectural soundness, local deployment readiness, and performance.
            </p>
          </div>
        </div>
      )}

      {/* Universal Recent Challenges Grid for ALL Users */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Recent Open Challenges in Ethiopia
          </h3>
          <Link href="/challenges" className="text-xs font-bold text-[#006877] hover:underline flex items-center gap-1">
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {challenges.map((ch) => (
            <div key={ch.id} className="p-5 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-between gap-4 hover:border-[#cbecee] transition-all">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#eff9fa] text-[#006877] px-2.5 py-0.5 rounded-full border border-[#cbecee]">
                  {ch.category}
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-2">{ch.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{ch.startupName} • Deadline: {ch.deadline}</p>
              </div>
              <button
                onClick={() => openChallengeModal(ch)}
                className="px-3.5 py-1.5 rounded-xl bg-[#006877] text-white text-xs font-bold hover:bg-[#004d58] transition-all cursor-pointer flex-shrink-0"
              >
                Inspect
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
