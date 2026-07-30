import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Flame, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { topCandidatesData } from '../data/mockData';

/**
 * LeaderboardSection Component
 * Displays the "Top Candidates" leaderboard card featuring 3D podium avatars for ranks 1, 2, and 3,
 * winged badge graphics, and purple list rows for runner-up ranks 4, 5, and 6.
 */
export const LeaderboardSection = ({ onSelectCandidate, onNavigate }) => {
  const rank1 = topCandidatesData.find((c) => c.rank === 1);
  const rank2 = topCandidatesData.find((c) => c.rank === 2);
  const rank3 = topCandidatesData.find((c) => c.rank === 3);
  const runnersUp = topCandidatesData.filter((c) => c.rank > 3);

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      {/* Outer Curved Deep Navy/Purple Gradient Card Container */}
      <div className="relative bg-gradient-to-br from-[#1d0e57] via-[#2a137e] to-[#160a45] rounded-[32px] md:rounded-[40px] p-6 md:p-12 text-white shadow-2xl border border-purple-500/20 overflow-hidden">
        
        {/* Top Right Live Tag */}
        <div className="absolute top-6 right-6 hidden sm:flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-xs font-semibold">
          <Trophy className="w-3.5 h-3.5 text-yellow-300" />
          <span>Weekly Hall of Fame</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Side: Top 3 Podium Cards & Runner-up List */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Top 3 Podium Cards Container */}
            <div className="flex items-end justify-center gap-3 sm:gap-6 w-full max-w-md pb-6">
              
              {/* Rank 2 Silver Podium (Left) */}
              <motion.div
                whileHover={{ y: -6, scale: 1.05 }}
                onClick={() => rank2 && onSelectCandidate(rank2)}
                className="flex flex-col items-center cursor-pointer group order-2 sm:order-1"
              >
                <div className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-2xl p-1 bg-gradient-to-b from-gray-300 via-slate-200 to-slate-400 shadow-xl overflow-hidden group-hover:shadow-slate-300/30 transition-all">
                  <img
                    src={rank2?.avatar}
                    alt={rank2?.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  {/* Silver Wing Badge (#2) */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <div className="relative flex items-center justify-center">
                      <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
                        <path d="M0 12 C15 0 25 12 30 20 C35 12 45 0 60 12 L30 24 Z" fill="#94a3b8" />
                      </svg>
                      <span className="absolute text-xs font-black text-gray-900">#2</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Rank 1 Gold Crown Podium (Center Elevated) */}
              <motion.div
                whileHover={{ y: -8, scale: 1.05 }}
                onClick={() => rank1 && onSelectCandidate(rank1)}
                className="flex flex-col items-center cursor-pointer group z-10 transform -translate-y-2 order-1 sm:order-2"
              >
                <div className="relative w-28 h-32 sm:w-32 sm:h-40 rounded-2xl p-1.5 bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-600 shadow-2xl shadow-yellow-500/20 overflow-hidden group-hover:shadow-yellow-400/40 transition-all">
                  
                  {/* Gold Crown Floating Top Badge */}
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 z-20">
                    <span className="text-lg">👑</span>
                  </div>

                  <img
                    src={rank1?.avatar}
                    alt={rank1?.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-xl"
                  />

                  {/* Gold Wing Badge (#1) */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <div className="relative flex items-center justify-center">
                      <svg width="68" height="28" viewBox="0 0 60 24" fill="none">
                        <path d="M0 12 C15 0 25 12 30 20 C35 12 45 0 60 12 L30 24 Z" fill="#f59e0b" />
                      </svg>
                      <span className="absolute text-xs font-black text-gray-950">#1</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Rank 3 Bronze Podium (Right) */}
              <motion.div
                whileHover={{ y: -6, scale: 1.05 }}
                onClick={() => rank3 && onSelectCandidate(rank3)}
                className="flex flex-col items-center cursor-pointer group order-3 sm:order-3"
              >
                <div className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-2xl p-1 bg-gradient-to-b from-amber-600 via-amber-700 to-amber-900 shadow-xl overflow-hidden group-hover:shadow-amber-600/30 transition-all">
                  <img
                    src={rank3?.avatar}
                    alt={rank3?.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  {/* Bronze Wing Badge (#3) */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <div className="relative flex items-center justify-center">
                      <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
                        <path d="M0 12 C15 0 25 12 30 20 C35 12 45 0 60 12 L30 24 Z" fill="#d97706" />
                      </svg>
                      <span className="absolute text-xs font-black text-white">#3</span>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Runner-up Candidates List Rows (Ranks 4, 5, 6) */}
            <div className="w-full space-y-2.5 mt-4">
              {runnersUp.map((candidate) => (
                <motion.div
                  key={candidate.id}
                  whileHover={{ x: 6, backgroundColor: 'rgba(255, 255, 255, 0.12)' }}
                  onClick={() => onSelectCandidate(candidate)}
                  className="flex items-center justify-between gap-2.5 p-3 sm:p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <span className="text-xs font-bold text-purple-300 w-5 shrink-0">
                      #{candidate.rank}
                    </span>
                    <img
                      src={candidate.avatar}
                      alt={candidate.name}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border border-purple-400/30 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5 truncate">
                        <span className="truncate">{candidate.name}</span>
                        {candidate.rank <= 3 && <CheckCircle className="w-3.5 h-3.5 text-blue-400 shrink-0" />}
                      </h4>
                      <p className="text-[10px] sm:text-xs text-purple-200/70 truncate">{candidate.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] sm:text-xs font-extrabold text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20 whitespace-nowrap shrink-0">
                      {candidate.score} pts
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Right Side: Title & Info Column */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4">
              Top <span className="text-white">Candidates</span>
            </h2>
            <p className="text-purple-200/80 text-sm md:text-base leading-relaxed mb-6 font-normal">
              Explore weekly top performers, track skill rankings across global learning tracks, and celebrate standout developers earning badges and verified certifications.
            </p>

            {onNavigate && (
              <button
                onClick={() => onNavigate('leaderboard')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 transition-all cursor-pointer group"
              >
                <Trophy className="w-4 h-4 text-yellow-300" />
                <span>View Full Leaderboard</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
