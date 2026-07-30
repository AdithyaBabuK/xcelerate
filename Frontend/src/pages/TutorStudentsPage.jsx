import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Search, Mail, MessageCircle, CheckCircle2, Award, X, Send } from 'lucide-react';
import { tutorAnalytics } from '../data/extendedMockData';

/**
 * TutorStudentsPage Component
 * Displays student roster enrolled in tutor's courses, progress tracking bars,
 * and direct feedback & mentor message modal trigger.
 */
export const TutorStudentsPage = () => {
  const [students, setStudents] = useState(tutorAnalytics.recentStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendFeedback = (e) => {
    e.preventDefault();
    setFeedbackSent(true);
    setTimeout(() => {
      setFeedbackSent(false);
      setSelectedStudent(null);
      setFeedbackText('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0d0628] text-white py-10 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-[#1f0b63] via-[#331398] to-[#18074d] rounded-3xl p-8 border border-purple-500/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-white">Enrolled Students Directory</h1>
            <p className="text-xs text-purple-200/80 mt-1">
              Monitor individual student progress, offer 1-on-1 code reviews, and award completion certificates.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-300" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student or course..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-purple-300/50 outline-none focus:border-purple-400"
            />
          </div>
        </div>

        {/* Student List */}
        <div className="bg-[#150a3c] border border-purple-500/20 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="space-y-3">
            {filtered.map((st) => (
              <div
                key={st.id}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-600/30 border border-purple-400/30 flex items-center justify-center font-black text-white">
                    {st.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{st.name}</h3>
                    <p className="text-xs text-purple-300/70">{st.course}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end shrink-0">
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-mono font-extrabold whitespace-nowrap shrink-0">
                    {st.progress} Progress
                  </span>

                  <button
                    onClick={() => setSelectedStudent(st)}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Send Mentor Feedback</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Feedback Modal */}
        <AnimatePresence>
          {selectedStudent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#190c4d] border border-purple-500/30 rounded-3xl p-6 max-w-md w-full text-white shadow-2xl space-y-4"
              >
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                  <div>
                    <h3 className="text-base font-black text-white">Send Feedback to {selectedStudent.name}</h3>
                    <div className="text-[11px] text-purple-300">{selectedStudent.course}</div>
                  </div>
                  <button
                    onClick={() => setSelectedStudent(null)}
                    className="p-1 rounded-full text-purple-300 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {feedbackSent ? (
                  <div className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 p-4 rounded-2xl text-xs font-bold text-center flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>Feedback sent to student inbox!</span>
                  </div>
                ) : (
                  <form onSubmit={handleSendFeedback} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-purple-200 mb-1">Mentor Note / Code Review</label>
                      <textarea
                        required
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        rows={4}
                        placeholder="Great progress on Module 2! Focus on vector normalization for your capstone project..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white outline-none focus:border-purple-400"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Deliver Feedback Note</span>
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
