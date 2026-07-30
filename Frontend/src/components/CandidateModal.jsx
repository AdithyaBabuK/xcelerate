import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Flame, BookOpen, Star, Award, CheckCircle2 } from 'lucide-react';

/**
 * CandidateModal Component
 * Displays a detailed profile card popover when any candidate in the LeaderboardSection is clicked.
 * Shows candidate rank, score points, completed courses count, streak days, and achievements.
 */
export const CandidateModal = ({ candidate, onClose }) => {
  if (!candidate) return null;

  return (
    <AnimatePresence>
      {/* Dark overlay backdrop with blur */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-[#1c0f59] border border-purple-500/30 rounded-3xl p-6 shadow-2xl text-white overflow-hidden"
        >
          {/* Top Right Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Candidate Profile Avatar Header */}
          <div className="flex flex-col items-center text-center mt-2">
            <div className="relative">
              <img
                src={candidate.avatar}
                alt={candidate.name}
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-full object-cover border-4 border-purple-400 shadow-xl"
              />
              {/* Rank Badge Pill */}
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 font-extrabold px-3 py-1 rounded-full text-xs shadow-lg flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" />
                <span>Rank #{candidate.rank}</span>
              </div>
            </div>

            <h3 className="text-2xl font-black mt-4 text-white">{candidate.name}</h3>
            <p className="text-purple-300 text-xs font-semibold">{candidate.role}</p>

            <div className="inline-flex items-center gap-1.5 mt-3 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 font-bold text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>{candidate.score} Gamified Score Points</span>
            </div>
          </div>

          {/* Key Metrics Stats Grid */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center gap-1 text-purple-300 text-xs mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Modules Finished</span>
              </div>
              <div className="text-xl font-extrabold text-white">{candidate.coursesCompleted}</div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center gap-1 text-amber-400 text-xs mb-1">
                <Flame className="w-3.5 h-3.5 fill-amber-400" />
                <span>Active Streak</span>
              </div>
              <div className="text-xl font-extrabold text-white">{candidate.streakDays} Days</div>
            </div>
          </div>

          {/* Highlight Achievement Detail Card */}
          <div className="mt-4 bg-purple-950/60 border border-purple-500/30 rounded-2xl p-4">
            <div className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-1 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Recent Milestone Achievement</span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed font-medium">
              "{candidate.recentAchievement}"
            </p>
          </div>

          {/* Close Profile Button */}
          <button
            onClick={onClose}
            className="w-full mt-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition-colors cursor-pointer"
          >
            Close Profile
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
