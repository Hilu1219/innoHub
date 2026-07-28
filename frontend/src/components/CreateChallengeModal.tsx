'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Rocket } from 'lucide-react';

export const CreateChallengeModal: React.FC = () => {
  const { isCreateModalOpen, setIsCreateModalOpen, addChallenge, currentUser } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'AI / ML' | 'FinTech' | 'AgriTech' | 'HealthTech' | 'Clean Energy' | 'Smart Gov'>('AI / ML');
  const [description, setDescription] = useState('');
  const [reward, setReward] = useState('');
  const [deadline, setDeadline] = useState('');

  if (!isCreateModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    addChallenge({
      title,
      category,
      description,
      startupName: currentUser?.companyName || currentUser?.username || 'Verified Startup',
      reward: reward || '$5,000 USD Pilot Grant',
      deadline: deadline || '2026-10-01',
    });

    setTitle('');
    setDescription('');
    setReward('');
    setDeadline('');
    setIsCreateModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 bg-[#006877] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5" />
            <h3 className="text-lg font-bold">Post New Innovation Challenge</h3>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Challenge Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. AI-Powered Soil Moisture Predictor"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
              >
                <option value="AI / ML">AI / ML</option>
                <option value="FinTech">FinTech</option>
                <option value="AgriTech">AgriTech</option>
                <option value="HealthTech">HealthTech</option>
                <option value="Clean Energy">Clean Energy</option>
                <option value="Smart Gov">Smart Gov</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Deadline Date
              </label>
              <input
                type="date"
                required
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Reward / Contract Value
            </label>
            <input
              type="text"
              value={reward}
              onChange={(e) => setReward(e.target.value)}
              placeholder="e.g. $10,000 USD + Mentorship"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Detailed Requirements & Problem Statement
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the exact bottleneck, dataset availability, target accuracy, and technical expectations..."
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#006877] outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold bg-[#006877] text-white hover:bg-[#004d58] rounded-xl shadow-sm cursor-pointer"
            >
              Publish Challenge
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
