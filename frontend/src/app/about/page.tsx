'use client';

import React from 'react';
import { Info, Building2, ShieldCheck, Target, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Info className="w-7 h-7 text-[#006877]" />
          About InnoHub
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          National Innovation & Startup Ecosystem Initiative by the Ministry of Innovation and Technology
        </p>
      </div>

      {/* Main Banner */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-4">
          <div className="inline-block bg-white px-4 py-2.5 rounded-2xl border border-slate-200/80 shadow-md">
            <img
              src="/images/mint-logo.png"
              alt="Ministry Logo"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          <strong>InnoHub</strong> is an official national digital platform established by the <strong>Ministry of Innovation and Technology (MInT)</strong> to accelerate technology adoption, empower Ethiopian tech entrepreneurs, and cultivate local software talent.
        </p>
      </div>

      {/* Mission Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#eff9fa] text-[#006877] flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">For Startups</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Access talent to solve core engineering bottlenecks, prototype novel features, and scale local innovations.
          </p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">For Innovators</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Gain recognition, work on high-value industry challenges, and earn pilot grants and contracts.
          </p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900">For Mentors</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Guide national tech talent, evaluate solution architectures, and help shape Ethiopia&apos;s digital future.
          </p>
        </div>
      </div>
    </div>
  );
}
