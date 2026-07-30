import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Flame, Award, Star, CheckCircle2, Sparkles, Filter } from 'lucide-react';
import { topCandidatesData } from '../data/mockData';

/**
 * LmsLeaderboardPage Component
 * Full-page live leaderboard for learners featuring filterable timeframe tabs (Weekly, Monthly, All-Time),
 * podium cards for top 3 candidates, points breakdown, and candidate details popover.
 */
export const LmsLeaderboardPage = ({ onSelectCandidate, theme = 'dark' }) => {
  const [timeframe, setTimeframe] = useState('weekly');
  const isLight = theme === 'light';

  return (
    <div className={`min-h-screen py-6 sm:py-10 px-3 sm:px-6 md:px-8 font-sans transition-colors ${
      isLight ? 'bg-slate-50 text-slate-900' : 'bg-[#0d0628] text-white'
    }`}>
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Banner Header */}
        <div className={`rounded-2xl sm:rounded-3xl p-4 sm:p-8 border shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 ${
          isLight
            ? 'bg-gradient-to-r from-purple-800 via-indigo-800 to-purple-950 border-purple-700 text-white'
            : 'bg-gradient-to-r from-[#1b0a5c] via-[#2d1288] to-[#160847] border-purple-500/20 text-white'
        }`}>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-bold mb-1">
              <Trophy className="w-3.5 h-3.5" />
              <span>Live Gamified Rankings</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">Xcelerate Leaderboard</h1>
            <p className="text-xs text-purple-200/90 mt-1 max-w-xl">
              Earn XP by completing daily coding challenges, passing quiz checkpoints, and helping peers in community forums.
            </p>
          </div>

          {/* Timeframe Filter Tabs */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white/10 p-1.5 rounded-2xl border border-white/15 shrink-0 w-full sm:w-auto overflow-x-auto scrollbar-none">
            {['weekly', 'monthly', 'alltime'].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`flex-1 sm:flex-none px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer whitespace-nowrap text-center ${
                  timeframe === tf
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-purple-200 hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Podium Top 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 items-end">
          
          {/* Rank #2 Silver */}
          <motion.div
            whileHover={{ y: -6 }}
            onClick={() => onSelectCandidate(topCandidatesData[1])}
            className={`order-2 md:order-1 rounded-3xl p-6 text-center shadow-2xl cursor-pointer relative border ${
              isLight
                ? 'bg-white border-slate-200 text-slate-900 shadow-purple-900/5'
                : 'bg-[#150a3c] border-slate-400/30 text-white'
            }`}
          >
            <div className="w-20 h-20 rounded-2xl mx-auto mb-3 border-2 border-slate-300 overflow-hidden shadow-lg">
              <img
                src={topCandidatesData[1]?.avatar}
                alt={topCandidatesData[1]?.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="bg-slate-400/20 text-slate-700 dark:text-slate-200 border border-slate-300/50 px-3 py-0.5 rounded-full text-xs font-black">
              #2 Rank
            </span>
            <h3 className={`text-lg font-black mt-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>{topCandidatesData[1]?.name}</h3>
            <p className={`text-xs ${isLight ? 'text-purple-700 font-semibold' : 'text-purple-300'}`}>{topCandidatesData[1]?.role}</p>
            <div className="mt-3 text-sm font-black text-amber-500 dark:text-amber-300 font-mono">
              {topCandidatesData[1]?.score} XP
            </div>
          </motion.div>

          {/* Rank #1 Gold (Center Elevated) */}
          <motion.div
            whileHover={{ y: -8 }}
            onClick={() => onSelectCandidate(topCandidatesData[0])}
            className={`order-1 md:order-2 rounded-3xl p-8 text-center shadow-2xl cursor-pointer relative transform md:-translate-y-4 border ${
              isLight
                ? 'bg-gradient-to-b from-purple-900 to-indigo-900 border-amber-400/50 text-white shadow-purple-900/20'
                : 'bg-gradient-to-b from-[#221066] to-[#30139e] border-amber-400/40 text-white shadow-yellow-500/10'
            }`}
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl">👑</div>
            <div className="w-24 h-24 rounded-2xl mx-auto mb-3 border-4 border-amber-400 overflow-hidden shadow-2xl">
              <img
                src={topCandidatesData[0]?.avatar}
                alt={topCandidatesData[0]?.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 px-4 py-1 rounded-full text-xs font-black">
              #1 Champion
            </span>
            <h3 className="text-xl font-black text-white mt-2">{topCandidatesData[0]?.name}</h3>
            <p className="text-xs text-purple-200">{topCandidatesData[0]?.role}</p>
            <div className="mt-3 text-base font-black text-amber-300 font-mono">
              {topCandidatesData[0]?.score} XP
            </div>
          </motion.div>

          {/* Rank #3 Bronze */}
          <motion.div
            whileHover={{ y: -6 }}
            onClick={() => onSelectCandidate(topCandidatesData[2])}
            className={`order-3 md:order-3 rounded-3xl p-6 text-center shadow-2xl cursor-pointer relative border ${
              isLight
                ? 'bg-white border-amber-200/80 text-slate-900 shadow-purple-900/5'
                : 'bg-[#150a3c] border-amber-600/30 text-white'
            }`}
          >
            <div className="w-20 h-20 rounded-2xl mx-auto mb-3 border-2 border-amber-600 overflow-hidden shadow-lg">
              <img
                src={topCandidatesData[2]?.avatar}
                alt={topCandidatesData[2]?.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="bg-amber-700/20 text-amber-700 dark:text-amber-400 border border-amber-600/30 px-3 py-0.5 rounded-full text-xs font-black">
              #3 Rank
            </span>
            <h3 className={`text-lg font-black mt-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>{topCandidatesData[2]?.name}</h3>
            <p className={`text-xs ${isLight ? 'text-purple-700 font-semibold' : 'text-purple-300'}`}>{topCandidatesData[2]?.role}</p>
            <div className="mt-3 text-sm font-black text-amber-500 dark:text-amber-300 font-mono">
              {topCandidatesData[2]?.score} XP
            </div>
          </motion.div>

        </div>

        {/* Rankings Full Table List */}
        <div className={`rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl space-y-3 border ${
          isLight
            ? 'bg-white border-purple-100 text-slate-900 shadow-purple-900/5'
            : 'bg-[#150a3c] border-purple-500/20 text-white'
        }`}>
          <h3 className={`text-xs sm:text-sm font-bold uppercase tracking-wider mb-2 ${
            isLight ? 'text-purple-900' : 'text-purple-300'
          }`}>
            Complete Rankings & XP Scoreboards
          </h3>

          <div className="space-y-2">
            {topCandidatesData.map((cand) => (
              <div
                key={cand.id}
                onClick={() => onSelectCandidate(cand)}
                className={`rounded-xl sm:rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-2.5 sm:gap-4 cursor-pointer transition-all border ${
                  isLight
                    ? 'bg-purple-50/50 hover:bg-purple-100/70 border-purple-100 text-slate-800'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-4 min-w-0 flex-1">
                  <span className={`w-5 sm:w-6 text-xs sm:text-sm font-black shrink-0 ${isLight ? 'text-purple-700' : 'text-purple-300'}`}>
                    #{cand.rank}
                  </span>
                  <img
                    src={cand.avatar}
                    alt={cand.name}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border border-purple-400/30 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className={`text-xs sm:text-sm font-bold flex items-center gap-1 sm:gap-1.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                      <span className="truncate max-w-[110px] xs:max-w-[160px] sm:max-w-none">{cand.name}</span>
                      {cand.rank <= 3 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                    </h4>
                    <p className={`text-[10px] sm:text-xs truncate ${isLight ? 'text-slate-500' : 'text-purple-300/80'}`}>{cand.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                  <div className="hidden sm:block text-right">
                    <div className="text-xs font-bold text-amber-600 dark:text-amber-300">{cand.coursesCompleted} Courses</div>
                    <div className={`text-[10px] ${isLight ? 'text-slate-500' : 'text-purple-300'}`}>{cand.streakDays} Day Streak</div>
                  </div>
                  <span className={`px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold border shrink-0 whitespace-nowrap ${
                    isLight
                      ? 'bg-purple-100 border-purple-200 text-purple-900'
                      : 'bg-purple-600/30 border-purple-400/30 text-purple-200'
                  }`}>
                    {cand.score} XP
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
