'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Challenge, Solution } from '../data/mockData';
import { X, Building2, Gift, Calendar, Star, Send, Award, CheckCircle, Clock, FileText, Plus } from 'lucide-react';

interface SolutionModalProps {
  challenge: Challenge | null;
  onClose: () => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({ challenge, onClose }) => {
  const { currentUser, solutions, addSolution, addRating, autoSubmitMode, setAutoSubmitMode } = useApp();
  
  // Submission form state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [solTitle, setSolTitle] = useState('');
  const [solDesc, setSolDesc] = useState('');

  // Rating state
  const [ratingSolId, setRatingSolId] = useState<string | null>(null);
  const [stars, setStars] = useState<number>(5);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (autoSubmitMode) {
      setIsSubmitting(true);
    }
  }, [autoSubmitMode]);

  if (!challenge) return null;

  const challengeSolutions = solutions.filter((s) => s.challengeId === challenge.id);

  const handleSubmitSolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!solTitle.trim() || !solDesc.trim()) return;

    addSolution({
      challengeId: challenge.id,
      innovatorName: currentUser?.username || 'Innovator',
      title: solTitle,
      description: solDesc,
    });

    setSolTitle('');
    setSolDesc('');
    setIsSubmitting(false);
    setAutoSubmitMode(false);
  };

  const handleRateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ratingSolId) return;

    addRating(ratingSolId, stars, feedback);
    setRatingSolId(null);
    setFeedback('');
  };

  const handleClose = () => {
    setIsSubmitting(false);
    setAutoSubmitMode(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-start justify-between gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#006877]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#006877] text-white mb-2">
              {challenge.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              {challenge.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-300">
              <span className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5 text-[#008fa4]" /> {challenge.startupName}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#008fa4]" /> Deadline: {challenge.deadline}</span>
              {challenge.reward && <span className="flex items-center gap-1.5 text-amber-400 font-semibold"><Gift className="w-3.5 h-3.5" /> {challenge.reward}</span>}
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors relative z-10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Challenge Description */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
              Challenge Specification
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/80 whitespace-pre-line">
              {challenge.description}
            </p>
          </div>

          {/* Submissions Section */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Submitted Solutions ({challengeSolutions.length})
              </h4>
              {!isSubmitting && (
                <button
                  onClick={() => setIsSubmitting(true)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#059669] text-white hover:bg-emerald-700 transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Submit Solution Proposal</span>
                </button>
              )}
            </div>

            {/* Submission Form */}
            {isSubmitting && (
              <form onSubmit={handleSubmitSolution} className="bg-emerald-50/60 border border-emerald-200 p-5 rounded-2xl space-y-4 mb-4">
                <h5 className="text-sm font-bold text-emerald-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-700" />
                  Submit Solution Proposal for {challenge.title}
                </h5>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Solution Title</label>
                  <input
                    type="text"
                    required
                    value={solTitle}
                    onChange={(e) => setSolTitle(e.target.value)}
                    placeholder="e.g. Real-time OCR Inference Engine"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#059669]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Architecture & Technical Overview</label>
                  <textarea
                    required
                    rows={4}
                    value={solDesc}
                    onChange={(e) => setSolDesc(e.target.value)}
                    placeholder="Describe your tech stack, algorithms, and key results..."
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#059669]"
                  />
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitting(false);
                      setAutoSubmitMode(false);
                    }}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#059669] text-white hover:bg-emerald-700 shadow-sm cursor-pointer"
                  >
                    Post Submission
                  </button>
                </div>
              </form>
            )}

            {/* Solutions List */}
            {challengeSolutions.length > 0 ? (
              <div className="space-y-4">
                {challengeSolutions.map((sol) => (
                  <div key={sol.id} className="border border-slate-200 rounded-2xl p-4 bg-white hover:border-slate-300 transition-all">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h5 className="text-base font-bold text-slate-900">{sol.title}</h5>
                        <p className="text-xs text-slate-500 mt-0.5">By {sol.innovatorName} • {sol.submittedAt}</p>
                      </div>
                      {sol.isApproved ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle className="w-3.5 h-3.5" /> Approved
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                          <Clock className="w-3.5 h-3.5" /> Pending Review
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{sol.description}</p>

                    {/* Ratings Section */}
                    {sol.ratings.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Mentor Reviews</span>
                        {sol.ratings.map((r) => (
                          <div key={r.id} className="bg-slate-50 p-2.5 rounded-xl text-xs text-slate-700">
                            <div className="flex items-center justify-between font-semibold">
                              <span>{r.mentorName}</span>
                              <span className="flex items-center text-amber-500 gap-1">
                                <Star className="w-3.5 h-3.5 fill-current" /> {r.score}/5
                              </span>
                            </div>
                            {r.feedback && <p className="text-slate-600 mt-1 italic">"{r.feedback}"</p>}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Rate Action Button */}
                    {ratingSolId !== sol.id && (
                      <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end">
                        <button
                          onClick={() => setRatingSolId(sol.id)}
                          className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-500 text-white hover:bg-amber-600 flex items-center gap-1.5 cursor-pointer"
                        >
                          <Award className="w-3.5 h-3.5" /> Rate Solution
                        </button>
                      </div>
                    )}

                    {/* Mentor Rating Form */}
                    {ratingSolId === sol.id && (
                      <form onSubmit={handleRateSubmit} className="mt-3 p-3 bg-amber-50/80 border border-amber-200 rounded-xl space-y-3">
                        <h6 className="text-xs font-bold text-amber-900">Evaluate & Score Solution</h6>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-700">Score:</span>
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setStars(num)}
                              className={`p-1 px-2 text-xs font-bold rounded-md cursor-pointer ${stars === num ? 'bg-amber-500 text-white' : 'bg-white text-slate-700 border'}`}
                            >
                              {num} ★
                            </button>
                          ))}
                        </div>
                        <textarea
                          rows={2}
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          placeholder="Provide constructive feedback for the startup & innovator..."
                          className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg outline-none"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setRatingSolId(null)}
                            className="px-2.5 py-1 text-xs text-slate-600 cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-3 py-1 text-xs font-bold bg-amber-600 text-white rounded-lg cursor-pointer"
                          >
                            Submit Rating
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                <p className="text-xs text-slate-500">No solutions submitted yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
