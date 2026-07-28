'use client';

import React from 'react';
import { Challenge } from '../data/mockData';
import { Building2, Gift, Calendar, Eye, ArrowRight, Lightbulb } from 'lucide-react';

interface ChallengeCardProps {
  challenge: Challenge;
  solutionCount?: number;
  onSelect: (challenge: Challenge) => void;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({
  challenge,
  solutionCount = 0,
  onSelect,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 hover:border-[#cbecee] rounded-2xl p-6 shadow-sm hover:shadow-glow transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#eff9fa] text-[#006877] border border-[#cbecee]">
            {challenge.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {challenge.deadline}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#006877] transition-colors line-clamp-2 leading-snug">
          {challenge.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
          {challenge.description}
        </p>

        {/* Startup & Reward Meta */}
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#006877]" />
            <span className="truncate">{challenge.startupName}</span>
          </div>
          {challenge.reward && (
            <div className="flex items-center gap-2 text-amber-700 font-semibold">
              <Gift className="w-4 h-4 text-amber-600" />
              <span>{challenge.reward}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs font-semibold text-emerald-700">
          <span className="flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60">
            <Lightbulb className="w-3.5 h-3.5 text-emerald-600" />
            {solutionCount} {solutionCount === 1 ? 'Solution' : 'Solutions'}
          </span>
        </div>

        <button
          onClick={() => onSelect(challenge)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#006877] text-white hover:bg-[#004d58] transition-all shadow-sm hover:shadow-md group-hover:translate-x-0.5"
        >
          <span>Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
