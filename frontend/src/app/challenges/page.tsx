'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChallengeCard } from '../../components/ChallengeCard';
import { Target, Search, PlusCircle, Filter } from 'lucide-react';

export default function ChallengesPage() {
  const { challenges, solutions, openChallengeModal, setIsCreateModalOpen, currentUser } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI / ML', 'FinTech', 'AgriTech', 'HealthTech', 'Clean Energy', 'Smart Gov'];

  const filteredChallenges = challenges.filter((ch) => {
    const matchesCategory = selectedCategory === 'All' || ch.category === selectedCategory;
    const matchesSearch =
      ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.startupName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Target className="w-7 h-7 text-[#006877]" />
            Challenges Marketplace
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse open problem statements, submit technical proposals, and secure contracts
          </p>
        </div>

        {currentUser?.role === 'startup' && (
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#006877] text-white text-xs font-bold hover:bg-[#004d58] transition-all shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post Challenge</span>
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Search Input */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 w-full sm:w-80 text-sm focus-within:border-[#006877] focus-within:bg-white transition-all">
            <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, keyword or company..."
              className="bg-transparent border-none outline-none w-full text-slate-800 text-xs sm:text-sm placeholder-slate-400"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            <Filter className="w-4 h-4 text-slate-400 mr-1 flex-shrink-0 hidden sm:inline" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#006877] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Challenges Grid */}
      {filteredChallenges.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((ch) => {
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
      ) : (
        <div className="text-center py-16 bg-white border border-slate-200/80 rounded-3xl space-y-3">
          <Target className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-700">No Challenges Found</h3>
          <p className="text-xs text-slate-500">Try adjusting your category filter or search keywords.</p>
        </div>
      )}
    </div>
  );
}
