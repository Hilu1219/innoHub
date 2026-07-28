'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/StatCard';
import { ChallengeCard } from '../components/ChallengeCard';
import { Users, Target, Lightbulb, Award, ArrowRight, Building2, ShieldCheck, Sparkles, PlusCircle } from 'lucide-react';

export default function HomePage() {
  const { challenges, solutions, openChallengeModal, setIsCreateModalOpen } = useApp();

  const totalSolutions = solutions.length;
  const recentChallenges = challenges.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Hero Banner Section with Ministry Logo */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-[#006877] rounded-3xl p-8 sm:p-12 text-white shadow-xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#006877]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-6">
          {/* Ministry Logo Badge Header with Crisp White Background Pill */}
          <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-slate-200/80 shadow-md">
            <img
              src="/images/mint-logo.png"
              alt="Ministry of Innovation and Technology Logo"
              className="h-9 sm:h-10 w-auto object-contain"
            />
            <span className="text-xs font-bold tracking-wide uppercase text-[#006877] border-l border-slate-200 pl-3">
              Official Platform
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-emerald-300 to-teal-200">InnoHub</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-200 font-light leading-relaxed">
            Where Innovation Meets Collaboration — Empowering Ethiopian Startups, Tech Innovators, and Mentors across the nation.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/challenges"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#006877] hover:bg-[#005763] text-white text-sm font-bold shadow-lg shadow-[#006877]/30 hover:shadow-xl transition-all cursor-pointer"
            >
              <Target className="w-4 h-4" />
              <span>Browse Challenges</span>
            </Link>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-sm font-bold shadow-lg transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post a Challenge</span>
            </button>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-bold transition-all cursor-pointer"
            >
              <span>View Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ecosystem Metrics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Platform Users"
          value={128}
          icon={Users}
          variant="teal"
          description="Registered Startups, Innovators & Mentors"
        />
        <StatCard
          title="Open Challenges"
          value={challenges.length}
          icon={Target}
          variant="emerald"
          description="Active Industry & Gov Bottlenecks"
        />
        <StatCard
          title="Submitted Solutions"
          value={totalSolutions}
          icon={Lightbulb}
          variant="amber"
          description="Evaluated Tech Proposals"
        />
        <StatCard
          title="Verified Mentors"
          value={24}
          icon={Award}
          variant="rose"
          description="Expert Technical Advisors"
        />
      </section>

      {/* Recent Challenges Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Featured Challenges
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">Explore active problem statements needing solutions</p>
          </div>
          <Link
            href="/challenges"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#006877] bg-[#eff9fa] hover:bg-[#cbecee] border border-[#cbecee] transition-all cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentChallenges.map((ch) => {
            const solCount = solutions.filter((s) => s.challengeId === ch.id).length;
            return (
              <ChallengeCard
                key={ch.id}
                challenge={ch}
                solutionCount={solCount}
                onSelect={(selected) => openChallengeModal(selected)}
              />
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">How InnoHub Works</h2>
          <p className="text-sm text-slate-500">A streamlined process connecting challenges to scalable tech solutions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#cbecee] transition-all space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#eff9fa] text-[#006877] flex items-center justify-center font-black text-xl shadow-xs">
              1
            </div>
            <h3 className="font-bold text-slate-900">1. Startups Post</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Startups and government offices post real technical bottlenecks, rewards, and datasets.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-all space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black text-xl shadow-xs">
              2
            </div>
            <h3 className="font-bold text-slate-900">2. Innovators Solve</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Software engineers & researchers design solutions and submit code repositories & architectures.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-all space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-black text-xl shadow-xs">
              3
            </div>
            <h3 className="font-bold text-slate-900">3. Mentors Validate</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Expert mentors evaluate feasibility, score proposals, and approve top solutions for pilots.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Card */}
      <section className="bg-gradient-to-r from-[#006877] to-[#008fa4] rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-lg">
        <h3 className="text-2xl font-black">Ready to Make National Impact?</h3>
        <p className="text-sm text-slate-100 max-w-xl mx-auto">
          Join thousands of Ethiopian tech innovators, startups, and mentors on InnoHub.
        </p>
        <div className="pt-2 flex justify-center gap-4">
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-xl bg-white text-[#006877] text-sm font-bold shadow-md hover:bg-slate-100 transition-all cursor-pointer"
          >
            Launch Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}
