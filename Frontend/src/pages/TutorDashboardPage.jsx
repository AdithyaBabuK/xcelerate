import React from 'react';
import { motion } from 'motion/react';
import {
  DollarSign,
  Users,
  BookOpen,
  Star,
  Sparkles,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  ArrowUpRight
} from 'lucide-react';
import { tutorAnalytics } from '../data/extendedMockData';

/**
 * TutorDashboardPage Component
 * Instructor/Seller portal displaying total revenue, active student count, AI analytics insights
 * (drop-off recommendations, engagement spikes), published course listing overview, and sales trends.
 */
export const TutorDashboardPage = ({ onNavigateTutorTab }) => {
  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-10 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#1f0b63] via-[#331398] to-[#18074d] rounded-3xl p-8 border border-purple-500/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instructor Command Center</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white">Tutor Dashboard</h1>
            <p className="text-xs text-purple-200/80 mt-1 max-w-xl">
              Track course sales, student completion metrics, and AI-powered recommendations to optimize your curriculum.
            </p>
          </div>

          <button
            onClick={() => onNavigateTutorTab('tutor-courses')}
            className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#120738] font-black text-xs shadow-xl transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span>Create / Edit Course</span>
          </button>
        </div>

        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-purple-300 text-xs font-semibold">
              <span>Total Revenue Earned</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-white font-mono">${tutorAnalytics.totalRevenue}</div>
            <div className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.4% this month</span>
            </div>
          </div>

          <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-purple-300 text-xs font-semibold">
              <span>Active Students</span>
              <Users className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-3xl font-black text-white font-mono">{tutorAnalytics.activeStudents}</div>
            <div className="text-[11px] text-purple-300/70">Across {tutorAnalytics.totalCourses} Published Courses</div>
          </div>

          <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-purple-300 text-xs font-semibold">
              <span>Average Student Rating</span>
              <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
            </div>
            <div className="text-3xl font-black text-amber-300 font-mono">{tutorAnalytics.averageRating} / 5.0</div>
            <div className="text-[11px] text-purple-300/70">99.2% Positive Feedback</div>
          </div>

          <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-purple-300 text-xs font-semibold">
              <span>Monthly Payout</span>
              <DollarSign className="w-4 h-4 text-amber-300" />
            </div>
            <div className="text-3xl font-black text-white font-mono">${tutorAnalytics.monthlyRevenue}</div>
            <button
              onClick={() => onNavigateTutorTab('tutor-profile')}
              className="text-[11px] text-amber-300 font-bold hover:underline flex items-center gap-1"
            >
              <span>View Wallet & Bank Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* AI Analytics Recommendations Box */}
        <div className="bg-gradient-to-r from-[#1a0c4f] via-[#241068] to-[#160845] border border-purple-400/30 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Xcelerate AI Analytics & Student Retention Insights</span>
            </h2>
            <span className="bg-amber-400/20 text-amber-300 text-[10px] font-black px-3 py-1 rounded-full border border-amber-400/30">
              Live AI Monitor
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tutorAnalytics.aiInsights.map((insight, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs space-y-2"
              >
                <div className="flex items-center gap-2 font-bold text-white">
                  {insight.type === 'success' && <Sparkles className="w-4 h-4 text-emerald-400" />}
                  {insight.type === 'warning' && <AlertCircle className="w-4 h-4 text-amber-300" />}
                  {insight.type === 'recommendation' && <Lightbulb className="w-4 h-4 text-indigo-300" />}
                  <span>{insight.title}</span>
                </div>
                <p className="text-purple-200/80 leading-relaxed">{insight.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Student Enrollments Table */}
        <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Recent Student Progress</h3>
            <button
              onClick={() => onNavigateTutorTab('tutor-students')}
              className="text-xs text-purple-300 font-bold hover:underline"
            >
              View All Enrolled Students →
            </button>
          </div>

          <div className="space-y-2">
            {tutorAnalytics.recentStudents.map((st) => (
              <div
                key={st.id}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0 flex-1 pr-2">
                  <div className="font-bold text-white truncate">{st.name}</div>
                  <div className="text-purple-300/70 truncate">{st.course}</div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="bg-purple-600/30 border border-purple-400/30 text-purple-200 px-3 py-1 rounded-full font-mono font-bold whitespace-nowrap text-xs shrink-0">
                    {st.progress} Complete
                  </span>
                  <span className="text-purple-300/60 font-mono text-[11px] whitespace-nowrap">{st.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
